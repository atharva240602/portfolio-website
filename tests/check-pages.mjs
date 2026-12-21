// Opens the site in headless Chrome or Edge and, at three window sizes, visits
// every page in both themes. Fails on script errors, blank pages, sideways
// scrolling, or a theme toggle that does not switch and remember the theme.
// No dependencies. Set CHROME=/path/to/browser to choose the browser.
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SIZES = [[1024, 768], [1366, 768], [1920, 1080]];
const TIMEOUT = 45000;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = process.env.CHROME || [
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find(existsSync);
if (!browser) { console.error("No Chrome or Edge found. Set CHROME=/path/to/browser."); process.exit(1); }

// Runs inside the page.
async function inPage() {
  const errors = window.__errors, root = document.documentElement;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const toggle = document.getElementById("theme-toggle");
  const backgrounds = {};
  if (root.dataset.theme !== "light") errors.push("first visit is not in the light theme");
  for (const theme of ["light", "dark"]) {
    if (root.dataset.theme !== theme) toggle.click();
    if (root.dataset.theme !== theme) errors.push(`toggle did not switch to ${theme}`);
    backgrounds[theme] = getComputedStyle(document.body).backgroundColor;
    for (const page of ["", "journey", "projects", "github", "cv"]) {
      location.hash = `#/${page}`;
      await sleep(700);
      const at = `${theme} #/${page}`;
      if (document.getElementById("app").textContent.trim().length < 80) errors.push(`${at}: page is blank`);
      scrollTo({ left: 100, behavior: "instant" });
      // Headless Chrome counts the scrollbar's own width as overflow, so allow that much.
      if (scrollX > innerWidth - root.clientWidth) errors.push(`${at}: scrolls sideways by ${scrollX}px`);
      scrollTo({ left: 0, behavior: "instant" });
      for (const el of document.querySelectorAll(".bar *, #app :is(.card, .tl-item, .paper, h1, h2, h3, p, a, button, .chip)")) {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > root.clientWidth + 1 || r.left < -1)) { errors.push(`${at}: <${el.tagName.toLowerCase()} class="${el.className}"> is outside the window`); break; }
      }
    }
  }
  if (backgrounds.light === backgrounds.dark) errors.push("both themes have the same background");
  if (localStorage.getItem("theme") !== "dark") errors.push("theme choice is not remembered");
  await fetch("/__report" + location.search, { method: "POST", body: JSON.stringify(errors) });
}
const catcher = `<script>window.__errors=[];addEventListener("error",e=>__errors.push("script error: "+(e.message||"failed to load "+(e.target.src||e.target.href))));addEventListener("unhandledrejection",e=>__errors.push("unhandled: "+e.reason))</script>`;

const waiting = new Map();
const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (req.method === "POST") {
    let body = "";
    req.on("data", (d) => (body += d)).on("end", () => { res.end(); waiting.get(url.searchParams.get("size"))?.(JSON.parse(body)); });
    return;
  }
  const file = join(ROOT, normalize(url.pathname === "/" ? "/index.html" : url.pathname));
  if (!file.startsWith(ROOT) || !existsSync(file)) { res.writeHead(404).end(); return; }
  let out = readFileSync(file);
  if (file.endsWith("index.html")) out = String(out).replace("<head>", "<head>" + catcher).replace("</body>", `<script>(${inPage})()</script></body>`);
  res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" }).end(out);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));

const results = await Promise.all(SIZES.map(async ([w, h]) => {
  const size = `${w}x${h}`, profile = mkdtempSync(join(tmpdir(), "pages-"));
  const done = new Promise((r) => { waiting.set(size, r); setTimeout(() => r([`no result within ${TIMEOUT / 1000}s`]), TIMEOUT).unref(); });
  const p = spawn(browser, ["--headless=new", "--disable-gpu", "--no-first-run", ...(process.platform === "linux" ? ["--no-sandbox"] : []),
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding", `--user-data-dir=${profile}`, `--window-size=${w},${h}`,
    `http://127.0.0.1:${server.address().port}/?size=${size}`], { stdio: "ignore" });
  const errors = await done;
  const closed = new Promise((r) => p.once("exit", r));
  p.kill(); await closed;
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  console.log(`${errors.length ? "FAIL" : "pass"}  ${size}  5 pages x 2 themes`);
  errors.forEach((e) => console.log(`        - ${e}`));
  return errors.length === 0;
}));
server.close();
process.exit(results.every(Boolean) ? 0 : 1);
