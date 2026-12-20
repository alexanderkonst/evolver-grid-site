// Clock F (issue #806) browser pass: every place at 390 and 1280, at the frozen etalon time, as a signed-in player with the birthday 1985-01-04 (so the Year lights what is lived).
// Usage: node render-clock-f.mjs <base-url> <out-dir>   (playwright-core + a system Chromium, like render-clock-b.mjs / render-clock-e.mjs)
// Places: /village, /equilibrium (the stage), /preview/equilibrium-v2 (the product page, the same EquilibriumV2Page as the gated /build/equilibrium). The profile (/game/me/overview)
// sits behind the player gate and is covered by the unit test. Per place and width: a page screenshot, the dial's crop, what is lit in each cycle, the crown's hit rect and dots, the open icon.
// Nothing leaves the machine: every backend call is answered locally.
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

const [base = "http://127.0.0.1:8190", out = "/tmp/shots-f"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const USER = { id: "00000000-0000-0000-0000-000000000497", aud: "authenticated", role: "authenticated", email: "smoke@example.com", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00.000Z" };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const places = [["village", "/village"], ["stage", "/equilibrium"], ["product", "/preview/equilibrium-v2"]];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
const report = [];
for (const [w, h] of [[390, 844], [1280, 800]]) {
  for (const [name, path] of places) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, reducedMotion: "reduce", hasTouch: w < 600 });
    const page = await ctx.newPage();
    await page.clock.install({ time: FROZEN });
    const exp = Math.floor(Date.now() / 1000) + 24 * 3600;
    const jwt = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USER.id, exp, role: "authenticated", aud: "authenticated", email: USER.email })}.sig`;
    const session = { access_token: jwt, refresh_token: "mock", token_type: "bearer", expires_in: 86400, expires_at: exp, user: USER };
    await page.addInitScript(([s, key]) => { try { localStorage.setItem("bioclock-finish", "moonlit"); localStorage.setItem("evolver-auth-token", JSON.stringify(s)); localStorage.setItem(key, "1985-01-04"); } catch { /* none */ } }, [session, `equilibrium_v2_birthday:${USER.id}`]);
    await page.route(/\.supabase\.co\/auth\/v1\/user/, (r) => r.fulfill({ json: USER }));
    await page.route(/\.supabase\.co\/rest\/v1\//, (r) => r.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "*/0" }, body: "[]" }));
    await page.route(/\.supabase\.co\/functions\/v1\//, (r) => r.fulfill({ json: {} }));
    const tag = `${name}-${w}`;
    try {
      await page.goto(`${base}${path}`, { waitUntil: "load", timeout: 60000 });
      await page.waitForSelector(".bio-clock__dial", { timeout: 30000 });
      await page.waitForTimeout(2500);
      await page.screenshot({ path: `${out}/page-${tag}.jpg`, type: "jpeg", quality: 85 });
      await page.locator(".bio-clock__stage").first().screenshot({ path: `${out}/dial-${tag}.png` });
      const probe = await page.evaluate(() => {
        const dial = document.querySelector(".bio-clock__stage").getBoundingClientRect();
        const crown = document.querySelector(".bio-clock__crown-hit")?.getBoundingClientRect();
        const dots = [...document.querySelectorAll("[data-finish-point]")].map((g) => { const r = g.querySelector(".bio-clock__crown-gem").getBoundingClientRect(); return [g.getAttribute("data-finish-point"), g.getAttribute("data-lit"), Math.round((r.x + r.width / 2 - dial.x) / dial.width * 2000) / 10, Math.round((r.y + r.height / 2 - dial.y) / dial.height * 2000) / 10]; });
        const rect = (r) => r && { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom) };
        return {
          dialPx: Math.round(dial.width),
          rings: [...document.querySelectorAll(".bio-clock__dial [data-ring]")].map((e) => e.getAttribute("data-ring")),
          lit: { week: [...document.querySelectorAll("[data-week-track]")].map((e) => e.getAttribute("data-lit")), moon: [...document.querySelectorAll("[data-moon-arc]")].map((e) => e.getAttribute("data-lit")), year: document.querySelector("[data-ring=year]")?.getAttribute("data-year-lit") },
          crownHit: rect(crown), viewport: [innerWidth, innerHeight], dotsInDialUnits: dots,
          icon: document.querySelector(".bio-clock__open") ? rect(document.querySelector(".bio-clock__open").getBoundingClientRect()) : null,
          plates: document.querySelectorAll(".bio-clock__centre rect, .bio-clock__centre line, .bio-clock__centre [filter], .bio-clock__centre [mask]").length,
          background: !!document.querySelector("[data-clock-backdrop], .clock-backdrop, [class*=backdrop]"),
        };
      });
      report.push({ tag, ...probe });
      console.log(JSON.stringify({ tag, ...probe }));
    } catch (e) { console.log(tag, "ERR", String(e).split("\n")[0]); }
    await ctx.close();
  }
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
await browser.close();
