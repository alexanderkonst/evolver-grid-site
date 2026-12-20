// Clock E (issue #783) browser pass: L-17 (the open icon) and §0.2 (every place the same clock).
// Usage: node render-clock-e.mjs <base-url> <out-dir>   (playwright-core + a system Chromium, like render-clock-d.mjs)
// For /village, /equilibrium, the product (/preview/equilibrium-v2 = the same EquilibriumV2Page without the player gate) and the profile (/game/me/overview, behind MeGate: reported if a guest cannot see it)
// at 390 and 1280, at the frozen etalon time (2026-12-05T17:27:00-07:00, America/Mazatlan, guest, Moonlit) and at «now»: a page screenshot, and one JSON line with the open icon's
// numbers (present, hit box, visual box, angle and distance from the dial's centre, link target, aria-label, focus ring) and the normalised dial SVG for the parity comparison.
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const [base = "http://127.0.0.1:8190", out = "/tmp/shots-e"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const places = [["village", "/village"], ["stage", "/equilibrium"], ["product", "/preview/equilibrium-v2"], ["profile", "/game/me/overview"]]
  .filter(([n]) => !process.env.ONLY || process.env.ONLY.split(",").includes(n));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
const report = [];

for (const frozen of [true, false]) {
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    for (const [name, path] of places) {
      const tag = `${frozen ? "frozen" : "now"}-${name}-${w}`;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, hasTouch: w < 600 });
      const page = await ctx.newPage();
      if (frozen) await page.clock.install({ time: FROZEN });
      await page.addInitScript(() => { try { localStorage.setItem("bioclock-finish", "moonlit"); } catch { /* none */ } });
      try {
        await page.goto(`${base}${path}`, { waitUntil: "load", timeout: 60000 });
        await page.waitForSelector("[data-crown]", { timeout: 20000 });
        await page.waitForTimeout(1500);
        const probe = await page.evaluate(() => {
          const dial = document.querySelector(".bio-clock__stage").getBoundingClientRect();
          const R = dial.width / 2, cx = dial.x + R, cy = dial.y + R;
          const hit = document.querySelector(".bio-clock__open");
          const dot = document.querySelector(".bio-clock__open-dot");
          const rec = { dialPx: Math.round(dial.width), pills: document.querySelectorAll(".bio-clock__door").length, icons: document.querySelectorAll(".bio-clock__open").length, readableLinks: [...document.querySelectorAll("a")].filter((a) => /Open Equilibrium/.test(a.getAttribute("aria-label") ?? a.textContent ?? "")).length };
          if (hit && dot) {
            const hb = hit.getBoundingClientRect(), db = dot.getBoundingClientRect();
            const dx = db.x + db.width / 2 - cx, dy = db.y + db.height / 2 - cy;
            Object.assign(rec, {
              hitPx: [Math.round(hb.width * 10) / 10, Math.round(hb.height * 10) / 10], visualPx: [Math.round(db.width * 10) / 10, Math.round(db.height * 10) / 10],
              angleDeg: Math.round(Math.atan2(dx, -dy) * (180 / Math.PI) * 10) / 10, beyondRimPx: Math.round((Math.hypot(dx, dy) - R) * 10) / 10,
              href: hit.getAttribute("href"), aria: hit.getAttribute("aria-label"), title: hit.getAttribute("title"),
              onScreen: hb.left >= 0 && hb.right <= innerWidth && hb.top >= 0 && hb.bottom <= innerHeight,
              coversDial: !!document.elementFromPoint(cx, dial.bottom - 4)?.closest(".bio-clock__open"),
            });
          }
          // the dial's SVG, normalised: React ids stripped, and the K-ONE-2 lines dropped (a: size, b: centre words, c: labels, d: crown hit rect) plus the L-9 rose (constant on-screen pitch)
          const svg = document.querySelector(".bio-clock__dial").cloneNode(true);
          svg.querySelectorAll("text, .bio-clock__crown-hit, [data-guilloche], [class*=guilloche]").forEach((n) => n.remove());
          // React ids (useId) differ per mount: rename every id to its order of appearance, and every reference to it
          let html = svg.outerHTML.replace(/\s(style|class)=""/g, "");
          const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
          ids.forEach((id, i) => { html = html.split(`"${id}"`).join(`"id${i}"`).split(`#${id})`).join(`#id${i})`).split(`"#${id}"`).join(`"#id${i}"`); });
          return { rec, html };
        });
        const sha = createHash("sha1").update(probe.html).digest("hex").slice(0, 10);
        writeFileSync(`${out}/dial-${tag}.html`, probe.html);
        await page.screenshot({ path: `${out}/page-${tag}.jpg`, type: "jpeg", quality: 82 });
        const line = { tag, dialSvgSha: sha, ...probe.rec };
        report.push(line);
        console.log(JSON.stringify(line));
        if (probe.rec.icons && !frozen && w === 1280 && name === "village") {
          // keyboard focus ring and hover glow, close up
          await page.locator(".bio-clock__open").focus();
          await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Tab");
          const ring = await page.locator(".bio-clock__open-dot").evaluate((el) => { const cs = getComputedStyle(el); return { outline: cs.outlineStyle + " " + cs.outlineWidth, glow: cs.boxShadow }; });
          console.log(JSON.stringify({ tag: tag + "-focus", ...ring }));
          const box = await page.locator(".bio-clock__open").boundingBox();
          await page.screenshot({ path: `${out}/icon-focus-${tag}.png`, clip: { x: box.x - 60, y: box.y - 60, width: 170, height: 170 } });
          await page.mouse.move(box.x + 22, box.y + 22); await page.waitForTimeout(300);
          await page.screenshot({ path: `${out}/icon-hover-${tag}.png`, clip: { x: box.x - 60, y: box.y - 60, width: 170, height: 170 } });
        }
      } catch (e) {
        console.log(JSON.stringify({ tag, error: String(e).slice(0, 200) }));
      }
      await ctx.close();
    }
  }
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
await browser.close();
