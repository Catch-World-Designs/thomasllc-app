param(
  [string[]]$Paths = @(
    "/",
    "/about",
    "/investment-portfolio",
    "/commercial-real-estate",
    "/multifamily-investments",
    "/development-projects",
    "/acquisitions",
    "/investor-relations",
    "/companies",
    "/news",
    "/contact"
  ),
  [int[]]$Widths = @(320, 390, 768, 1024, 1366, 1920)
)

$ErrorActionPreference = "Stop"
$script:messageId = 0

function Receive-CdpMessage {
  param([System.Net.WebSockets.ClientWebSocket]$Socket)

  $buffer = New-Object byte[] 65536
  $stream = [System.IO.MemoryStream]::new()
  do {
    $segment = [ArraySegment[byte]]::new($buffer)
    $result = $Socket.ReceiveAsync($segment, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
    if ($result.Count -gt 0) {
      $stream.Write($buffer, 0, $result.Count)
    }
  } until ($result.EndOfMessage)

  $text = [Text.Encoding]::UTF8.GetString($stream.ToArray())
  $stream.Dispose()
  return $text | ConvertFrom-Json
}

function Send-CdpCommand {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [string]$Method,
    [hashtable]$Params = @{}
  )

  $script:messageId += 1
  $id = $script:messageId
  $payload = @{
    id = $id
    method = $Method
    params = $Params
  } | ConvertTo-Json -Depth 12 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($payload)
  $segment = [ArraySegment[byte]]::new($bytes)
  $Socket.SendAsync(
    $segment,
    [System.Net.WebSockets.WebSocketMessageType]::Text,
    $true,
    [Threading.CancellationToken]::None
  ).GetAwaiter().GetResult() | Out-Null

  do {
    $message = Receive-CdpMessage -Socket $Socket
  } until ($message.id -eq $id)

  if ($message.error) {
    throw "$Method failed: $($message.error.message)"
  }
  return $message.result
}

$target = Invoke-RestMethod -Method Put -Uri "http://127.0.0.1:9223/json/new?about:blank"
$socket = [System.Net.WebSockets.ClientWebSocket]::new()
$socket.ConnectAsync(
  [Uri]$target.webSocketDebuggerUrl,
  [Threading.CancellationToken]::None
).GetAwaiter().GetResult() | Out-Null

Send-CdpCommand -Socket $socket -Method "Page.enable" | Out-Null
Send-CdpCommand -Socket $socket -Method "Runtime.enable" | Out-Null

$expression = @'
(() => {
  const viewport = window.innerWidth;
  const root = document.documentElement;
  const elements = [...document.querySelectorAll("body *")];
  const offenders = elements
    .map((element) => {
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName.toLowerCase(),
        className: typeof element.className === "string" ? element.className.slice(0, 120) : "",
        left: Math.round(rect.left * 10) / 10,
        right: Math.round(rect.right * 10) / 10,
        width: Math.round(rect.width * 10) / 10
      };
    })
    .filter((item) => item.width > 0 && (item.left < -1 || item.right > viewport + 1))
    .slice(0, 15);

  const frame = document.querySelector('[class*="home-hero_frame"]')?.getBoundingClientRect();
  const copy = document.querySelector('[class*="home-hero_copy"]')?.getBoundingClientRect();
  const menu = document.querySelector('button[aria-label*="navigation"]')?.getBoundingClientRect();
  const rect = (value) => value ? ({
    left: Math.round(value.left * 10) / 10,
    right: Math.round(value.right * 10) / 10,
    top: Math.round(value.top * 10) / 10,
    bottom: Math.round(value.bottom * 10) / 10,
    width: Math.round(value.width * 10) / 10
  }) : null;

  return {
    url: location.pathname,
    viewport,
    scrollWidth: root.scrollWidth,
    overflow: root.scrollWidth > viewport + 1,
    offenders,
    hero: {
      frame: rect(frame),
      copy: rect(copy),
      menu: rect(menu),
      textRects: [...document.querySelectorAll("[data-hero-line]")].map((line) => rect(line.getBoundingClientRect())),
      leftGap: frame && copy ? Math.round((copy.left - frame.left) * 10) / 10 : null,
      rightGap: frame && copy ? Math.round((frame.right - copy.right) * 10) / 10 : null,
      textInsideFrame: frame ? [...document.querySelectorAll("[data-hero-line]")].every((line) => {
        const value = line.getBoundingClientRect();
        return value.left >= frame.left - 1 && value.right <= frame.right + 1;
      }) : null
    }
  };
})()
'@

$results = @()
foreach ($width in $Widths) {
  $height = if ($width -le 420) { 844 } elseif ($width -le 768) { 1024 } else { 900 }
  Send-CdpCommand -Socket $socket -Method "Emulation.setDeviceMetricsOverride" -Params @{
    width = $width
    height = $height
    screenWidth = $width
    screenHeight = $height
    deviceScaleFactor = 1
    mobile = ($width -le 768)
  } | Out-Null

  foreach ($path in $Paths) {
    Send-CdpCommand -Socket $socket -Method "Page.navigate" -Params @{
      url = "http://127.0.0.1:3000$path"
    } | Out-Null
    Start-Sleep -Milliseconds 1200

    $evaluation = Send-CdpCommand -Socket $socket -Method "Runtime.evaluate" -Params @{
      expression = $expression
      returnByValue = $true
      awaitPromise = $true
    }
    $value = $evaluation.result.value
    $results += [PSCustomObject]@{
      width = $width
      path = $path
      viewport = $value.viewport
      scrollWidth = $value.scrollWidth
      overflow = $value.overflow
      offenders = $value.offenders
      hero = $value.hero
    }
  }
}

$results | ConvertTo-Json -Depth 10
$socket.Dispose()
