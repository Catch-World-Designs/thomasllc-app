// Image position check.
//
// Opens every public page at many screen widths and measures, for each cropped
// (object-fit: cover) image, WHERE the main subject really ends up inside its frame.
// It fails when:
//   - a person's face (registered in src/lib/image-focus.json) is cropped,
//   - the subject is further from the frame centre than is physically possible,
//   - a cropped image is not registered / not rendered through <FocalImage>,
//   - the registry size no longer matches the real file,
//   - an image is broken, or the page scrolls sideways.
//
// Usage:
//   1. Start the site:   npm run build && npm run start         (or `npm run dev`)
//   2. In another shell: npm run check:images
//   Options (env):  BASE_URL=http://localhost:3000   CHROME_PATH=...   SHOTS=failed|person|all|none
//
// Screenshots and report.json are written to tmp/image-check/.
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const SHOTS = process.env.SHOTS || "failed";
const OUT = join(process.cwd(), "tmp", "image-check");
const registry = JSON.parse(readFileSync(join(process.cwd(), "src/lib/image-focus.json"), "utf8"));
delete registry._readme;

const VIEWPORTS = [
  [360, 740], [390, 844], [430, 932], [600, 900], [768, 1024],
  [1024, 768], [1280, 800], [1440, 900], [1920, 1080],
];

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return candidates.find((path) => existsSync(path));
}

async function pageList() {
  const response = await fetch(`${BASE}/sitemap.xml`);
  if (!response.ok) throw new Error(`Could not read ${BASE}/sitemap.xml (${response.status}). Is the site running?`);
  const xml = await response.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  return [...new Set(paths)];
}

// Runs inside the browser: measure every image on the page.
function measureImages(registryData) {
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const results = [];
  let id = 0;
  for (const img of document.querySelectorAll("img")) {
    const style = getComputedStyle(img);
    if (style.display === "none" || style.visibility === "hidden") continue;
    const bw = img.offsetWidth, bh = img.offsetHeight;
    if (bw < 2 || bh < 2) continue;
    if (img.closest("[hidden], [aria-hidden='true'][style*='display: none']")) continue;
    // Skip images hidden by a hidden ancestor.
    if (typeof img.checkVisibility === "function" && !img.checkVisibility()) continue;

    let src = img.currentSrc || img.src;
    try {
      const url = new URL(src, location.href);
      src = url.pathname.startsWith("/_next/image") ? decodeURIComponent(url.searchParams.get("url") || "") : url.pathname;
    } catch { /* keep src */ }

    const item = { src, alt: img.alt, frame: [bw, bh], flags: [], info: {} };
    if (img.complete && img.naturalWidth === 0) item.flags.push("BROKEN image");
    if (style.objectFit !== "cover") { item.skipped = `object-fit: ${style.objectFit}`; results.push(item); continue; }

    if (src.startsWith("/uploads/")) { item.skipped = "dashboard upload (no focal data)"; results.push(item); continue; }
    const entry = registryData[src];
    if (!entry) { item.flags.push("UNREGISTERED cover image (add it to src/lib/image-focus.json)"); results.push(item); continue; }
    if (!img.hasAttribute("data-focal")) item.flags.push("not rendered through <FocalImage>");

    const nw = img.naturalWidth || entry.w, nh = img.naturalHeight || entry.h;
    if (img.naturalWidth && Math.abs(nw / nh - entry.w / entry.h) / (entry.w / entry.h) > 0.02) {
      item.flags.push(`registry size ${entry.w}x${entry.h} does not match file ratio ${nw}x${nh}`);
    }
    const scale = Math.max(bw / nw, bh / nh);
    const sw = nw * scale, sh = nh * scale;
    const [px, py] = style.objectPosition.split(" ");
    const offset = (token, free) => (token.endsWith("%") ? (free * parseFloat(token)) / 100 : parseFloat(token));
    const offX = offset(px, bw - sw), offY = offset(py, bh - sh);

    // Where in the frame the subject is meant to land (default: centre). Heroes with text
    // on one side set --ax / --ay in their CSS.
    const anchor = (name) => { const v = parseFloat(style.getPropertyValue(name)); return Number.isFinite(v) ? v : 0.5; };
    const ax = anchor("--ax"), ay = anchor("--ay");
    const idealX = clamp(ax * bw - entry.x * sw, bw - sw, 0);
    const idealY = clamp(ay * bh - entry.y * sh, bh - sh, 0);
    const dx = (offX - idealX) / bw, dy = (offY - idealY) / bh;
    const subjectX = ((entry.x * sw + offX) / bw) * 100, subjectY = ((entry.y * sh + offY) / bh) * 100;
    item.info = { subject: [Math.round(subjectX), Math.round(subjectY)], offCentre: [Math.round(dx * 100), Math.round(dy * 100)] };

    if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
      item.flags.push(`subject is ${Math.round(Math.abs(dx) * 100)}% (x) / ${Math.round(Math.abs(dy) * 100)}% (y) away from the best possible position`);
    }
    if (entry.face) {
      const [x1, y1, x2, y2] = entry.face;
      const fx1 = x1 * sw + offX, fx2 = x2 * sw + offX, fy1 = y1 * sh + offY, fy2 = y2 * sh + offY;
      const tol = 1;
      if (fx1 < -tol || fy1 < -tol || fx2 > bw + tol || fy2 > bh + tol) {
        const parts = [];
        if (fx1 < -tol) parts.push("left"); if (fx2 > bw + tol) parts.push("right");
        if (fy1 < -tol) parts.push("top"); if (fy2 > bh + tol) parts.push("bottom");
        item.flags.push(`FACE CROPPED at ${parts.join("/")}`);
      }
      item.info.face = [Math.round(((fx1 + fx2) / 2 / bw) * 100), Math.round(((fy1 + fy2) / 2 / bh) * 100)];
      item.person = true;
    }
    img.setAttribute("data-imgcheck-id", String(id));
    item.id = id++;
    results.push(item);
  }
  const overflow = document.documentElement.scrollWidth - window.innerWidth;
  return { results, overflow };
}

async function main() {
  const executablePath = findBrowser();
  if (!executablePath) throw new Error("No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.");
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });

  const pages = await pageList();
  console.log(`Checking ${pages.length} pages x ${VIEWPORTS.length} widths on ${BASE}\n`);
  const browser = await chromium.launch({ executablePath, headless: true });
  const failures = [];
  const seen = new Set();
  let measured = 0;

  for (const [width, height] of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    for (const path of pages) {
      try {
        await page.goto(BASE + path, { waitUntil: "load", timeout: 60000 });
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 500) {
            window.scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 40));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 20000 }).catch(() => {});
        await page.waitForTimeout(250);
        const { results, overflow } = await page.evaluate(measureImages, registry);
        if (overflow > 1) failures.push({ path, width, flags: [`page scrolls sideways by ${overflow}px`] });
        for (const item of results) {
          if (item.skipped) continue;
          measured++;
          seen.add(item.src);
          if (item.flags.length) {
            failures.push({ path, width, ...item });
            if (SHOTS !== "none" && item.id !== undefined) {
              const name = `${path.replace(/\W+/g, "_") || "home"}__${width}__${item.src.split("/").pop()}.png`;
              await page.locator(`[data-imgcheck-id="${item.id}"]`).first().screenshot({ path: join(OUT, `FAIL__${name}`) }).catch(() => {});
            }
          } else if (SHOTS === "all" || (SHOTS === "person" && item.person)) {
            const name = `${path.replace(/\W+/g, "_") || "home"}__${width}__${item.src.split("/").pop()}.png`;
            await page.locator(`[data-imgcheck-id="${item.id}"]`).first().screenshot({ path: join(OUT, `ok__${name}`) }).catch(() => {});
          }
        }
      } catch (error) {
        failures.push({ path, width, flags: [`could not check page: ${error.message.split("\n")[0]}`] });
      }
    }
    await context.close();
    process.stdout.write(`  ${width}px done\n`);
  }
  await browser.close();

  writeFileSync(join(OUT, "report.json"), JSON.stringify({ base: BASE, measured, failures }, null, 2));
  console.log(`\nMeasured ${measured} image placements (${seen.size} different images).`);
  if (!failures.length) {
    console.log("PASS: every subject is as centred as its frame allows and no face is cropped.");
    return;
  }
  console.log(`FAIL: ${failures.length} problem(s)\n`);
  const grouped = new Map();
  for (const failure of failures) {
    const key = `${failure.path}  ${failure.src ? failure.src.split("/").pop() : ""}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(failure);
  }
  for (const [key, list] of grouped) {
    console.log(key);
    for (const f of list.slice(0, 20)) console.log(`   ${String(f.width).padStart(4)}px  ${f.flags.join("; ")}${f.frame ? `  [frame ${f.frame[0]}x${f.frame[1]}]` : ""}`);
  }
  console.log(`\nDetails and screenshots: ${OUT}`);
  process.exitCode = 1;
}

main().catch((error) => { console.error(error.message); process.exit(1); });
