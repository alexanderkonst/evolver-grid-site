import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const [base, out, lang, ...times] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [w, h] of [[1280, 800], [390, 844]]) for (const [n, p] of [["village", `/${lang}/village`], ["stage", `/${lang}/equilibrium`]]) for (const t of times) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, locale: lang });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(t) });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base + p, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector(".bio-clock__dial", { state: "attached", timeout: 30000 }).catch(() => console.log("noclock", n, w));
  await page.waitForTimeout(2500);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(() => {});
  const r = await page.evaluate(() => {
    const rc = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; };
    const texts = [...document.querySelectorAll("[data-centre-line]")].map((e) => ({ line: e.dataset.centreLine, txt: e.textContent.trim(), box: rc(e), tl: e.getAttribute("textLength") }));
    const labels = [...document.querySelectorAll("[data-weekday-label]")].map((e) => ({ txt: e.textContent, box: rc(e) }));
    const ov = [];
    for (const t of texts) for (const l of labels) { const a = t.box, b = l.box; if (a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]) ov.push(t.line + ":" + t.txt + " x " + l.txt); }
    const fs = getComputedStyle(document.querySelector("[data-centre-line]")).fontSize;
    return { texts: texts.map((x) => `${x.line}|${x.txt}|w${Math.round(x.box[2] - x.box[0])}|tl${x.tl}`), labels: labels.map((l) => l.txt).join(","), ov, fs, dial: document.querySelector(".bio-clock__stage").getBoundingClientRect().width };
  });
  console.log(n, w, t.slice(0, 16), JSON.stringify(r));
  await page.locator(".bio-clock__stage").first().screenshot({ path: `${out}/${lang}-${n}-${w}-${t.slice(5, 13).replace(/[:T]/g, "")}.png` });
  await ctx.close();
}
await browser.close();
