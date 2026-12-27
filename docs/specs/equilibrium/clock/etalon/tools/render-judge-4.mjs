// Row 19, judge FAIL #4 (2026-12-26 22:10 MST): signed-out pass, NO ?clockBirthday, clock frozen on Saturday 2026-12-26 22:10 Mazatlan. Usage: node render-judge-4.mjs <base-url> <out-dir> <tag>.
import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const [base, out, tag] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const places = [["village", "/village"], ["stage", "/equilibrium"], ["product", "/preview/equilibrium-v2"], ["profile", "/preview/clock-profile"]];
for (const [w, h] of [[1280, 800], [390, 844]]) for (const [n, p] of places) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, locale: "en-US" });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-26T22:10:00-07:00") });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base + p, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector(".bio-clock__dial", { state: "attached", timeout: 30000 }).catch(() => console.log("noclock", n, w));
  await page.waitForTimeout(2500);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.screenshot({ path: `${out}/${tag}-${n}-${w}.jpg`, type: "jpeg", quality: 80 });
  const r = await page.evaluate(() => {
    const q = (e) => { const b = e?.getBoundingClientRect(); return b && [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
    const c = document.querySelector(".bio-clock__crown");
    const head = document.querySelector(".bio-clock__crown-head");
    const cb = c.getBoundingClientRect();
    const el = document.elementFromPoint(cb.left + cb.width / 2, cb.top + cb.height / 2);
    const yr = document.querySelector("[data-ring=year]");
    const wk = [...document.querySelectorAll("[data-week-track]")].map((e) => e.getAttribute("data-week-track") + ":" + (e.getAttribute("data-lit") ?? ""));
    return { btn: q(c), head: q(head), atCentre: el === c || c.contains(el), year: yr?.getAttribute("data-year-lit"), yearDefault: yr?.getAttribute("data-year-default"), yearBox: q(yr), dial: q(document.querySelector(".bio-clock__stage")), weekLabels: [...document.querySelectorAll("[data-weekday-label]")].map((e) => e.textContent).join(","), wk };
  });
  console.log(n, w, JSON.stringify(r));
  // hover the Year ring at 12 o'clock (its top) and read the tooltip
  const st = await page.locator(".bio-clock__stage").first().boundingBox();
  await page.mouse.move(st.x + st.width / 2, st.y + st.height * (1 - 97 / 100) / 2 + 1);
  await page.waitForTimeout(400);
  const tip = await page.evaluate(() => document.querySelector("[data-testid=clock-year-tooltip]")?.textContent ?? null);
  console.log("  year tooltip on hover:", JSON.stringify(tip));
  await ctx.close();
}
await browser.close();
