import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const places = [["village", "/village"], ["stage", "/equilibrium"], ["product", "/preview/equilibrium-v2"], ["profile", "/preview/clock-profile"]];
for (const [w, h] of [[1280, 800], [390, 844]]) for (const [n, p] of places) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, locale: "en-US" });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-27T03:20:00-07:00") });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base + p, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector(".bio-clock__dial", { state: "attached", timeout: 30000 }).catch(() => console.log("noclock", n, w));
  await page.waitForTimeout(2000);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(() => {});
  const r = await page.evaluate(() => {
    const c = document.querySelector(".bio-clock__crown"); const cb = c.getBoundingClientRect();
    let hit = 0, tot = 0; const miss = [];
    for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
      const x = cb.left + 0.5 + (cb.width - 1) * i / 10, y = cb.top + 0.5 + (cb.height - 1) * j / 10;
      const e = document.elementFromPoint(x, y); tot++;
      if (e && (e === c || c.contains(e))) hit++; else miss.push([Math.round(x - cb.left), Math.round(y - cb.top), e?.tagName + "." + (e?.getAttribute?.("class") || "").toString().slice(0, 40)]);
    }
    // clipping ancestors
    const clips = []; for (let a = c.parentElement; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflow !== "visible" || s.overflowX !== "visible" || s.clipPath !== "none") { const b = a.getBoundingClientRect(); clips.push([a.tagName + "." + (a.getAttribute("class") || "").slice(0, 40), s.overflow, [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]]); } }
    const q = (e) => { const b = e?.getBoundingClientRect(); return b && [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
    const amber = [...document.querySelectorAll(".bio-clock__stage *")].filter((e) => /amber|sun|spark|bead|orb|lit/i.test(e.getAttribute("class") || "")).map((e) => e.getAttribute("class")).slice(0, 40);
    return { btn: q(c), head: q(document.querySelector(".bio-clock__crown-head")), hit: `${hit}/${tot}`, miss: miss.slice(0, 6), clips: clips.slice(0, 6), vw: innerWidth, amber };
  });
  console.log(n, w, JSON.stringify(r));
  await page.screenshot({ path: `${out}/${n}-${w}.png` });
  await ctx.close();
}
await browser.close();
