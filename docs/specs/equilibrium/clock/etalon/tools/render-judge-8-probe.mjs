import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const [base, out, lang = "en"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const places = [["village", "/village"], ["stage", "/equilibrium"]];
for (const [w, h] of [[1280, 800], [390, 844]]) for (const [n, p] of places) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, locale: lang });
  const page = await ctx.newPage();
  await page.addInitScript((l) => { try { localStorage.setItem("i18nextLng", l); } catch {} }, lang);
  await page.clock.install({ time: new Date("2026-12-27T08:20:00-07:00") });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base + p, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector(".bio-clock__dial", { state: "attached", timeout: 30000 }).catch(() => console.log("noclock", n, w));
  await page.waitForTimeout(2500);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(() => {});
  const r = await page.evaluate(() => {
    const c = document.querySelector(".bio-clock__crown"); const cb = c.getBoundingClientRect();
    const hd = document.querySelector(".bio-clock__crown-head").getBoundingClientRect();
    const cx = hd.left + hd.width / 2, cy = hd.top + hd.height / 2;
    // tap probe: which offsets from the head centre land on the crown
    const row = [], col = [];
    for (let dx = -30; dx <= 30; dx += 2) { const e = document.elementFromPoint(cx + dx, cy); row.push((e && (e === c || c.contains(e))) ? "#" : "."); }
    for (let dy = -36; dy <= 36; dy += 2) { const e = document.elementFromPoint(cx, cy + dy); col.push((e && (e === c || c.contains(e))) ? "#" : "."); }
    const cover = (dx, dy) => { const e = document.elementFromPoint(cx + dx, cy + dy); return e ? e.tagName + "." + (e.getAttribute("class") || "").toString().slice(0, 40) : null; };
    const q = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left * 10) / 10, Math.round(b.top * 10) / 10, Math.round(b.width * 10) / 10, Math.round(b.height * 10) / 10]; };
    return { btn: q(c), head: q(document.querySelector(".bio-clock__crown-head")), row: row.join(""), col: col.join(""), left22: cover(-22, 0), right22: cover(22, 0), up22: cover(0, -22), dn22: cover(0, 22), vw: innerWidth,
      dial: q(document.querySelector(".bio-clock__stage")) };
  });
  console.log(n, w, JSON.stringify(r));
  await page.screenshot({ path: `${out}/${n}-${w}.png` });
  await ctx.close();
}
await browser.close();
