// Clock D (issue #782), L-3: source pixels against device pixels for the face clay tile, in a real browser.
// Usage: node measure-clay-d.mjs <base-url> [page-path]   (playwright-core + system Chromium, like render-clock-c.mjs)
// For the page at 1280 and 390 wide, DPR 1, 2, 3, each finish: the tile's CSS size (computed background-size), the tile file the browser
// actually requested (image-set picks it), that file's natural width, and ratio = source px / drawn device px (drawn = CSS size x DPR).
// L-3 passes when ratio >= 1 at 1280 DPR 2 and 390 DPR 3 (and at every DPR 1 to 3).
import { chromium } from "playwright-core";
const [base = "http://127.0.0.1:8190", path = "/equilibrium"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [w, h] of [[1280, 800], [390, 844]]) {
  for (const dpr of [1, 2, 3]) {
    for (const finish of ["moonlit", "wheel", "dry"]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, timezoneId: "America/Mazatlan" });
      const page = await ctx.newPage();
      const asked = [];
      page.on("request", (rq) => { const m = /\/clay\/(clay-(?:moonlit|wheel|dry)(?:-1536)?\.webp)/.exec(rq.url()); if (m) asked.push(m[1]); });
      await page.addInitScript((f) => { try { localStorage.setItem("bioclock-finish", f); } catch { /* none */ } }, finish);
      await page.goto(`${base}${path}`, { waitUntil: "load", timeout: 60000 });
      await page.waitForSelector(".bio-clock__tile", { timeout: 30000 });
      await page.waitForTimeout(1500);
      const size = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector(".bio-clock__tile")).backgroundSize));
      const file = asked.filter((f) => f.includes(finish)).at(-1);
      const natural = await page.evaluate(async (u) => { const im = new Image(); im.src = u; await im.decode(); return im.naturalWidth; }, `/assets/equilibrium/clay/${file}`);
      const drawn = size * dpr;
      console.log(JSON.stringify({ vw: w, dpr, finish, file, sourcePx: natural, cssSizePx: size, drawnDevicePx: drawn, ratio: +(natural / drawn).toFixed(3), pass: natural >= drawn }));
      await ctx.close();
    }
  }
}
await browser.close();
