// Screenshots for issue #656 (redo of #652 / #653): /equilibrium in all three finishes and /village, at 390x844, 1024x1366, 1440x900.
//   PREVIEW_URL=http://127.0.0.1:8080 node e2e/scripts/shots-656.mjs
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const base = (process.env.PREVIEW_URL ?? "http://127.0.0.1:8080").replace(/\/$/, "");
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "screenshots");
mkdirSync(out, { recursive: true });
const sizes = [[390, 844], [1024, 1366], [1440, 900]];
const finishes = ["moonlit", "dry", "wheel"];

const browser = await chromium.launch();
for (const [w, h] of sizes) {
  for (const finish of finishes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 800 });
    await ctx.addInitScript((f) => { try { localStorage.setItem("bioclock-finish", f); } catch {} }, finish);
    const page = await ctx.newPage();
    await page.goto(`${base}/equilibrium`, { waitUntil: "load" });
    await page.locator(".bio-clock__dial").first().waitFor({ state: "visible", timeout: 25000 });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: join(out, `issue-redo-equilibrium-${w}x${h}-${finish}.png`) });
    if (finish === "moonlit") {
      const v = await ctx.newPage();
      await v.goto(`${base}/village`, { waitUntil: "load" });
      await v.locator(".moon-dial .bio-clock__dial").first().waitFor({ state: "visible", timeout: 25000 });
      await v.waitForTimeout(1500);
      await v.screenshot({ path: join(out, `issue-redo-village-${w}x${h}-${finish}.png`) });
    }
    await ctx.close();
  }
}
await browser.close();
