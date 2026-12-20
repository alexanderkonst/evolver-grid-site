// Clock D (issue #782), L-3: how much clay grain reaches the screen at DPR 3, before (the 1024 px tile stretched over 1536 device px, as in `64e31f0`) and after
// (the 1536 px tile drawn 1:1). Renders the tile as the clock draws it (512 CSS px, DPR 3) in a bare page and saves a 600x600 device-px crop per clay and variant;
// grain-d.py then reads the crops (grey stddev and high-pass energy).
// Usage: node measure-grain-d.mjs <base-url> <out-dir>
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const [base = "http://127.0.0.1:8190", out = "/tmp/grain-d"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const clay of ["moonlit", "wheel", "dry"]) {
  for (const variant of ["before-1024", "after-1536"]) {
    const file = variant === "before-1024" ? `clay-${clay}.webp` : `clay-${clay}-1536.webp`;
    const ctx = await browser.newContext({ viewport: { width: 300, height: 300 }, deviceScaleFactor: 3 });
    const page = await ctx.newPage();
    // a bare same-origin page that draws the tile the way BiologicClock.css does (512 CSS px, repeated)
    const html = `<body style="margin:0"><div id=t style="width:200px;height:200px;background:url(/assets/equilibrium/clay/${file}) center/512px 512px repeat"></div></body>`;
    await page.route(`${base}/__grain.html`, (r) => r.fulfill({ contentType: "text/html", body: html }));
    await page.goto(`${base}/__grain.html`, { waitUntil: "load" });
    await page.waitForTimeout(800);
    await page.locator("#t").screenshot({ path: `${out}/${clay}-${variant}.png` });
    await ctx.close();
  }
}
await browser.close();
