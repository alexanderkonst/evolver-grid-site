import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const base = process.argv[2];
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [w, h, touch] of [[1280, 800, false], [390, 844, true]]) for (const [n, p] of [["village", "/village"], ["stage", "/equilibrium"]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", hasTouch: touch, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-27T08:20:00-07:00") });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base + p, { waitUntil: "load" });
  await page.waitForSelector(".bio-clock__dial", { state: "attached" });
  await page.waitForTimeout(2000);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded();
  const head = await page.evaluate(() => { const b = document.querySelector(".bio-clock__crown-head").getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
  const label = () => page.locator("button.bio-clock__crown").getAttribute("aria-label");
  let ok = 0, tot = 0;
  for (const [dx, dy] of [[-22, 0], [22, 0], [0, -22], [0, 22], [-22, -22], [22, 22], [-22, 22], [22, -22], [0, 0], [0, 31], [0, -31]]) {
    const before = await label();
    const x = head[0] + dx, y = head[1] + dy;
    if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
    await page.waitForTimeout(250);
    const after = await label(); tot++; if (after !== before) ok++; else console.log("  no step at", n, w, dx, dy);
  }
  console.log(n, w, touch ? "touch" : "mouse", `${ok}/${tot} taps stepped the finish`);
  await ctx.close();
}
await browser.close();
