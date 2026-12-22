import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright/index.mjs";
// Row 26 round 4 evidence: node walk.mjs http://localhost:5173 <outdir> / /ru /es /village/reception /village /investor /no-such-page /library /ru/library /es/library
// Prints, per route and viewport: horizontal scroll, number of .moon-medallion nodes (must be 0), and each visible logo link [href, name, x, y, w, h].
const [,, base, outdir, ...paths] = process.argv;
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const sizes = { d1440: { width: 1440, height: 900, dsf: 1 }, m390: { width: 390, height: 844, dsf: 2, mobile: true } };
for (const [sn, s] of Object.entries(sizes)) for (const p of paths) {
  const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: s.dsf, isMobile: !!s.mobile, hasTouch: !!s.mobile });
  const page = await ctx.newPage();
  await page.goto(base + p, { waitUntil: "load" }); await page.waitForTimeout(4000);
  const info = await page.evaluate(() => ({ hs: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    med: document.querySelectorAll(".moon-medallion").length,
    marks: [...document.querySelectorAll("[data-brand-lockup]")].filter(e=>e.getBoundingClientRect().width>0).map(e => { const r = e.querySelector("img").getBoundingClientRect(); return [e.getAttribute("href"), e.getAttribute("aria-label"), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }) }));
  console.log(sn, p, JSON.stringify(info));
  const name = p.replace(/[\/?=&]+/g, "_").replace(/^_/, "") || "home";
  await page.screenshot({ path: `${outdir}/${sn}-${name}.png` });
  await ctx.close();
}
await browser.close();
