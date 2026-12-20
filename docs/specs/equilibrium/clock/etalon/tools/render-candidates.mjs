import { chromium } from "playwright-core";
const targets = { "64e31f0": 8181, "f6c463e": 8182, "c83d363": 8183, "main": 8184, "pr669": 8185 };
const views = [["equilibrium-390", "/equilibrium", 390, 844], ["equilibrium-1280", "/equilibrium", 1280, 800], ["village-1280", "/village", 1280, 800]];
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [sha, port] of Object.entries(targets)) for (const [name, path, w, h] of views) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-05T17:27:00-07:00") });
  await page.addInitScript(() => { try { localStorage.setItem("bioclock-finish", "moonlit"); } catch {} });
  try {
    await page.goto(`http://127.0.0.1:${port}${path}`, { waitUntil: "load", timeout: 60000 });
    await page.waitForSelector(".bio-clock__dial", { timeout: 30000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `/tmp/shots/${sha}-${name}-page.png` });
    const st = page.locator(".bio-clock__stage").first();
    const box = await st.boundingBox();
    console.log(sha, name, JSON.stringify(box));
    await st.screenshot({ path: `/tmp/shots/${sha}-${name}-stage.png` });
  } catch (e) { console.log(sha, name, "ERR", e.message.split("\n")[0]); }
  await ctx.close();
}
await browser.close();
