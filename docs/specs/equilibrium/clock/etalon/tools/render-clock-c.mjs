// Clock C (issue #781) browser pass: crown, three dots, hit area and the three finishes.
// Usage: node render-clock-c.mjs <base-url> <out-dir>   (needs playwright-core and a system Chromium, like render-clock-b.mjs)
// For /village and /equilibrium at 390 and 1280, at the frozen etalon time (2026-12-05T17:27:00-07:00, America/Mazatlan, guest) and at «now»:
//  - for each of the 3 finishes: a crop of the crown and dots (DPR 3), the dot centres in the 200 viewBox, the hit rect in CSS px, the lit/hollow state
//  - the finish change by a press, by Enter and Space, and by a vertical drag
//  - the hit rect against the viewport, and a tap on the dial next to the crown (it must not change the finish)
// Prints one JSON line per place; writes crops to <out-dir>.
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

const [base = "http://127.0.0.1:8190", out = "/tmp/shots-c"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const places = [["village-390", "/village", 390, 844], ["village-1280", "/village", 1280, 800], ["equilibrium-390", "/equilibrium", 390, 844], ["equilibrium-1280", "/equilibrium", 1280, 800]];
const ORDER = ["wheel", "dry", "moonlit"];
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
const report = [];

for (const frozen of [true, false]) {
  for (const [name, path, w, h] of places) {
    const tag = `${frozen ? "frozen" : "now"}-${name}`;
    if (only && !only.includes(tag)) continue;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 3, hasTouch: w < 600 });
    const page = await ctx.newPage();
    if (frozen) await page.clock.install({ time: FROZEN });
    let start = "moonlit";
    await page.addInitScript((f) => { try { localStorage.setItem("bioclock-finish", f); } catch { /* none */ } }, start);
    try {
      await page.goto(`${base}${path}`, { waitUntil: "load", timeout: 60000 });
      await page.waitForSelector("[data-crown]", { timeout: 30000 });
      await page.waitForTimeout(2000);
      const probe = () => page.evaluate(() => {
        const svg = document.querySelector(".bio-clock__crown-svg");
        const sr = svg.getBoundingClientRect(); // the 200 viewBox square
        const u = sr.width / 200;
        const hit = document.querySelector(".bio-clock__crown-hit").getBoundingClientRect();
        const dots = [...document.querySelectorAll("[data-finish-point]")].map((g) => {
          const c = g.querySelector("circle");
          const r = c.getBoundingClientRect();
          return { finish: g.getAttribute("data-finish-point"), lit: g.getAttribute("data-lit"), cx: +(((r.left + r.width / 2) - sr.left) / u).toFixed(2), cy: +(((r.top + r.height / 2) - sr.top) / u).toFixed(2) };
        });
        const crown = document.querySelector("[data-crown]");
        const head = document.querySelector(".bio-clock__crown-head").getBoundingClientRect();
        const dial = document.querySelector(".bio-clock__dial").getBoundingClientRect();
        // the topmost element at the hit's corners and centre: the crown, never the dial
        const at = (x, y) => { const e = document.elementFromPoint(x, y); return e ? (e.closest("[data-crown]") ? "crown" : e.className?.baseVal ?? e.className ?? e.tagName) : null; };
        return {
          label: crown.getAttribute("aria-label"),
          finish: document.querySelector("[data-clay]")?.getAttribute("data-clay") ?? null,
          hit: { x: +hit.left.toFixed(1), y: +hit.top.toFixed(1), w: +hit.width.toFixed(1), h: +hit.height.toFixed(1), right: +hit.right.toFixed(1), bottom: +hit.bottom.toFixed(1) },
          viewport: { w: innerWidth, h: innerHeight },
          unitPx: +u.toFixed(3), headPx: { w: +head.width.toFixed(1), h: +head.height.toFixed(1) },
          dots,
          hitAtCentre: at(hit.left + hit.width / 2, hit.top + hit.height / 2),
          dialEdgeRight: +dial.right.toFixed(1),
          hitOverlapsDialPx: +Math.max(0, dial.right - hit.left).toFixed(1),
        };
      });
      const clip = async (file) => {
        const p = await probe();
        const sr = await page.locator(".bio-clock__crown-svg").boundingBox();
        const u = sr.width / 200;
        const box = { x: sr.x + 176 * u, y: sr.y + 80 * u, width: 40 * u, height: 40 * u };
        await page.screenshot({ path: `${out}/${file}.png`, clip: box });
      };
      const rec = { tag, byFinish: {}, steps: [] };
      for (let i = 0; i < 3; i++) {
        const p = await probe();
        const cur = p.finish;
        rec.byFinish[cur] = p;
        await clip(`crown-${tag}-${cur}`);
        await page.mouse.click(p.hit.x + p.hit.w / 2, p.hit.y + p.hit.h / 2); // a real press on the crown's hit rect
        await page.waitForTimeout(500);
      }
      // keyboard and drag, from the current finish
      const before = (await probe()).finish;
      await page.locator("[data-crown]").focus();
      await page.keyboard.press("Enter"); await page.waitForTimeout(450);
      const afterEnter = (await probe()).finish;
      await page.keyboard.press("Space"); await page.waitForTimeout(450);
      const afterSpace = (await probe()).finish;
      const hr = (await probe()).hit;
      const cx = hr.x + hr.w / 2, cy = hr.y + hr.h / 2;
      await page.mouse.move(cx, cy - 12); await page.mouse.down(); await page.mouse.move(cx, cy + 14, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(450);
      const afterDrag = (await probe()).finish;
      // a tap on the dial just left of the crown's hit rect must not change the finish
      await page.mouse.click(hr.x - 6, cy); await page.waitForTimeout(300);
      const afterDialTap = (await probe()).finish;
      rec.steps = { before, afterEnter, afterSpace, afterDrag, afterDialTap };
      report.push(rec);
      console.log(JSON.stringify(rec));
      await page.screenshot({ path: `${out}/page-${tag}.png` });
    } catch (e) { console.log(tag, "ERR", e.message.split("\n")[0]); }
    await ctx.close();
  }
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
await browser.close();
