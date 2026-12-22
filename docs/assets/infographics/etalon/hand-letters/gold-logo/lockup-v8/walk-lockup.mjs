import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright/index.mjs";
const [,, base, tag, outdir] = process.argv;
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const sizes = { d1440: { width: 1440, height: 900, dsf: 1 }, m390: { width: 390, height: 844, dsf: 3, mobile: true } };
const routes = { en: "/library", ru: "/ru/library", es: "/es/library" };
for (const [sn, s] of Object.entries(sizes)) {
  for (const [lng, path] of Object.entries(routes)) {
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: s.dsf, isMobile: !!s.mobile, hasTouch: !!s.mobile });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: "load" });
    await page.waitForTimeout(3500);
    const hs = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    const m = await page.evaluate(() => { const l = document.querySelector("[data-brand-lockup]"); if (!l) return null; const kids=[...l.querySelectorAll("a")].map(a=>{const r=(a.querySelector("img")||a).getBoundingClientRect(); return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]}); return kids; });
    console.log(tag, sn, lng, "hscroll:", hs, "boxes:", JSON.stringify(m));
    await page.screenshot({ path: `${outdir}/${tag}-${sn}-${lng}.png`, clip: { x: 0, y: 0, width: s.width, height: s.mobile ? 140 : 260 } });
    await page.screenshot({ path: `${outdir}/${tag}-${sn}-${lng}-full.png` });
    await ctx.close();
  }
}
await browser.close();
