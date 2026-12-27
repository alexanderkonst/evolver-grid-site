import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [w, h] of [[1280, 800], [390, 844]]) for (const [n, p] of [["village", "/village"], ["stage", "/equilibrium"]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, locale: "en-US", hasTouch: w < 500 });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-27T03:20:00-07:00") });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base + p, { waitUntil: "load" });
  await page.waitForSelector(".bio-clock__dial", { state: "attached" });
  await page.waitForTimeout(1500);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(() => {});
  const lit = () => page.evaluate(() => [...document.querySelectorAll("[data-finish-point]")].find((e) => e.getAttribute("data-lit") === "true")?.getAttribute("data-finish-point"));
  const b = await page.locator(".bio-clock__crown").first().boundingBox();
  // taps at the four corners (2 px inside) and the middle of each edge: every one must step the finish
  const pts = [[2, 2], [b.width - 2, 2], [2, b.height - 2], [b.width - 2, b.height - 2], [b.width / 2, 2], [b.width / 2, b.height - 2], [2, b.height / 2], [b.width - 2, b.height / 2]];
  let changed = 0; let before = await lit();
  for (const [dx, dy] of pts) { if (w < 500) await page.touchscreen.tap(b.x + dx, b.y + dy); else await page.mouse.click(b.x + dx, b.y + dy); await page.waitForTimeout(450); const now = await lit(); if (now !== before) changed++; before = now; }
  const marks = await page.evaluate(() => ({ birthdayBead: !!document.querySelector("[data-birthday-dot]"), spark: !!document.querySelector("[data-now-spark=year]"), yearLit: document.querySelector("[data-ring=year]")?.getAttribute("data-year-lit"), litDots: document.querySelectorAll("[data-finish-point][data-lit=true]").length }));
  console.log(n, w, "box", Math.round(b.width), "x", Math.round(b.height), "taps that stepped the finish:", changed + "/" + pts.length, JSON.stringify(marks));
  await page.screenshot({ path: `${out}/after-${n}-${w}.png` });
  await ctx.close();
}
await browser.close();
