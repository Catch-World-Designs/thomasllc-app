const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

if (!process.env.NODE_ENV) process.env.NODE_ENV = "production";

const next = require("next");

const port = Number(process.env.PORT || 3000);
const hostname = process.env.APP_HOST || "0.0.0.0";
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

// ---------------------------------------------------------------------------
// Maintenance mode
//
// The site is "down for maintenance" while the file  maintenance.on  exists next to this
// file. No restart or rebuild is needed: create or delete the file (see
// scripts/maintenance.sh). Nothing else is touched: database, uploads and code stay as
// they are.
//   - Visitors get a friendly page with HTTP 503 + Retry-After, which tells Google the
//     outage is temporary (pages are NOT removed from search results).
//   - The admin area (/admin, /api/admin and the files it needs) stays reachable so the
//     owner can still sign in. Put the word "lockdown" inside maintenance.on to block
//     the admin area too.
// ---------------------------------------------------------------------------
const MAINTENANCE_FLAG = path.join(__dirname, "maintenance.on");
const RETRY_AFTER_SECONDS = 3600;

const MAINTENANCE_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Back soon | Thomas Everette Jr., LLC</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;
    background:radial-gradient(circle at 80% 10%,#0e4a36 0%,#02100b 55%);
    color:#f7f3e8;font-family:Georgia,"Times New Roman",serif;text-align:center}
  main{max-width:560px}
  .mark{display:inline-grid;place-items:center;width:64px;height:64px;margin-bottom:28px;
    border:1px solid #d9a441;color:#e8b958;font-size:1.25rem;letter-spacing:.08em}
  p.eyebrow{margin:0 0 14px;color:#e8b958;font:600 .74rem/1 Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase}
  h1{margin:0 0 18px;font-weight:400;font-size:clamp(2.2rem,7vw,3.6rem);line-height:1.05;letter-spacing:-.02em}
  p.body{margin:0;color:rgba(247,243,232,.82);font:1.05rem/1.7 Arial,sans-serif}
  hr{width:72px;margin:32px auto 0;border:0;border-top:1px solid #d9a441}
</style>
</head>
<body>
<main>
  <div class="mark">TJE</div>
  <p class="eyebrow">Thomas Everette Jr., LLC</p>
  <h1>We will be back shortly.</h1>
  <p class="body">Our website is temporarily unavailable while we carry out scheduled maintenance. Thank you for your patience. Please check back soon.</p>
  <hr>
</main>
</body>
</html>`;

function maintenanceState() {
  try {
    if (!fs.existsSync(MAINTENANCE_FLAG)) return null;
    const lockdown = /lockdown/i.test(fs.readFileSync(MAINTENANCE_FLAG, "utf8"));
    return { lockdown };
  } catch {
    return null;
  }
}

function isAdminArea(url) {
  const pathname = (url || "/").split("?")[0];
  return (
    pathname === "/admin" || pathname.startsWith("/admin/") ||
    pathname.startsWith("/api/admin/") ||
    pathname.startsWith("/_next/") || pathname === "/icon.svg" || pathname === "/favicon.ico"
  );
}

function serveMaintenance(request, response) {
  const headers = {
    "Cache-Control": "no-store, max-age=0",
    "Retry-After": String(RETRY_AFTER_SECONDS),
    "X-Robots-Tag": "noindex",
    "X-Content-Type-Options": "nosniff",
  };
  const wantsJson = (request.url || "").startsWith("/api/");
  if (wantsJson) {
    response.writeHead(503, { ...headers, "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ error: "The website is temporarily down for maintenance. Please try again later." }));
    return;
  }
  response.writeHead(503, { ...headers, "Content-Type": "text/html; charset=utf-8" });
  response.end(request.method === "HEAD" ? undefined : MAINTENANCE_PAGE);
}

app.prepare()
  .then(() => {
    const server = http.createServer((request, response) => {
      const maintenance = maintenanceState();
      if (maintenance && (maintenance.lockdown || !isAdminArea(request.url))) {
        serveMaintenance(request, response);
        return;
      }
      handle(request, response);
    });

    server.listen(port, hostname, () => {
      console.log(`Thomas Everette Jr., LLC is running on ${hostname}:${port}`);
    });

    const shutdown = () => {
      server.close(() => process.exit(0));
    };

    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  })
  .catch((error) => {
    console.error("Application failed to start.", error);
    process.exit(1);
  });
