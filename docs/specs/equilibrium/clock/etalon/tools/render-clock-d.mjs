// Clock D (issue #782) browser pass: L-2 (three backgrounds on the stage and the product, none on the Village) and L-3 (the face tile at DPR 1 to 3).
// Usage: node render-clock-d.mjs <base-url> <out-dir>   (playwright-core + a system Chromium, like render-clock-c.mjs)
// For /village, /equilibrium and /build/equilibrium at 390 and 1280, at the frozen etalon time (2026-12-05T17:27:00-07:00, America/Mazatlan, guest, Moonlit)
// and at «now»: a page screenshot, and for each of the three themes (pressed on the crown) the active picture, its file, and whether it is drawn.
// The village must report no backdrop at all. Prints one JSON line per page/theme; writes screenshots to <out-dir>.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const [base = "http://127.0.0.1:8190", out = "/tmp/shots-d"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const places = [["village", "/village"], ["equilibrium", "/equilibrium"],
  // `/build/equilibrium` is behind the player gate; `/preview/equilibrium-v2` is the same EquilibriumV2Page, unguarded (App.tsx), so a guest browser can see it
  ["product", "/preview/equilibrium-v2"]].filter(([n]) => !process.env.ONLY || process.env.ONLY.split(",").includes(n));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });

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
        await page.waitForSelector("[data-crown]", { timeout: 30000 });
        await page.waitForTimeout(1800);
        const probe = () => page.evaluate(() => {
          const layers = [...document.querySelectorAll(".clock-backdrop")];
          const on = document.querySelector('.clock-backdrop__bg[data-on="true"] img');
          const r = on?.getBoundingClientRect();
          return {
            backdrops: layers.length,
            bg: layers[0]?.getAttribute("data-bg") ?? null,
            finish: document.querySelector("[data-clay]")?.getAttribute("data-clay") ?? null,
            file: on ? (on.currentSrc || on.src).split("/").pop() : null,
            drawnCssPx: r ? [Math.round(r.width), Math.round(r.height)] : null,
            loaded: on ? on.complete && on.naturalWidth > 0 : null,
            naturalPx: on ? [on.naturalWidth, on.naturalHeight] : null,
            gradientOnStage: !!document.querySelector(".clock-stage") && /gradient/.test(getComputedStyle(document.querySelector(".clock-stage")).backgroundImage),
          };
        });
        const rec = { tag, themes: [] };
        const shots = name === "village" ? 1 : 3;
        for (let i = 0; i < shots; i++) {
          const p = await probe();
          rec.themes.push(p);
          await page.screenshot({ path: `${out}/page-${tag}-${p.finish}.jpg`, type: "jpeg", quality: 82 });
          if (i < shots - 1) {
            const hit = await page.locator(".bio-clock__crown-hit").first().boundingBox();
            await page.mouse.click(hit.x + hit.width / 2, hit.y + hit.height / 2);
            await page.waitForTimeout(900);
          }
        }
        console.log(JSON.stringify(rec));
      } catch (e) {
        console.log(JSON.stringify({ tag, error: String(e).slice(0, 200) }));
      }
      await ctx.close();
    }
  }
}
await browser.close();
