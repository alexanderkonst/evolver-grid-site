import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright/index.mjs";
// Row 26 round 4 (judge FAIL, door letters): phone 390x844 (touch, 2x) and desktop 1440 screenshots of the title screen per language.
// node door-walk.mjs http://127.0.0.1:5173 <outdir>
const [,, base, outdir] = process.argv;
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const sizes = { m390: { width: 390, height: 844, dsf: 2, mobile: true }, d1440: { width: 1440, height: 900, dsf: 1 } };
for (const [sn, s] of Object.entries(sizes)) for (const [lang, p] of [["en", "/"], ["ru", "/ru"], ["es", "/es"]]) {
  const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: s.dsf, isMobile: !!s.mobile, hasTouch: !!s.mobile });
  const page = await ctx.newPage();
  await page.goto(base + p, { waitUntil: "load" }); await page.waitForTimeout(5000);
  const info = await page.evaluate(() => ({ hs: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    door: [...document.querySelectorAll("img")].map(i => i.getAttribute("src")).filter(x => /\/game\/door\//.test(x || "")) }));
  console.log(sn, lang, JSON.stringify(info));
  await page.screenshot({ path: `${outdir}/${sn}-title-${lang}.png` });
  await ctx.close();
}
await browser.close();
