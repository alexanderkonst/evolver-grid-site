// Clock B (issue #780) browser pass: /village and /equilibrium at 390 and 1280, at the frozen etalon time and at «now».
// Usage: node render-clock-b.mjs <base-url> <out-dir>      (needs playwright-core and a system Chromium, like render-candidates.mjs)
// Modes: "guest" (no birthday: the Year is an empty track, as in the etalon's own render) and "bday" (a mocked signed-in player with the birthday
// 1985-01-04 cached in localStorage, so the Year ring lights the part lived). Nothing leaves the machine: every backend call is answered locally.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const [base = "http://127.0.0.1:8190", out = "/tmp/shots-b"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const USER = { id: "00000000-0000-0000-0000-000000000497", aud: "authenticated", role: "authenticated", email: "smoke@example.com", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00.000Z" };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const places = [["village-390", "/village", 390, 844], ["village-1280", "/village", 1280, 800], ["equilibrium-390", "/equilibrium", 390, 844], ["equilibrium-1280", "/equilibrium", 1280, 800]];
const runs = [["frozen", "guest", true], ["frozen", "bday", true], ["now", "bday", false]];

// ONLY="frozen:guest:equilibrium-1280" renders just those combinations (when:mode:place, comma separated)
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const [when, mode, frozen] of runs) {
  for (const [name, path, w, h] of places) {
    if (only && !only.includes(`${when}:${mode}:${name}`)) continue;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: 2, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    if (frozen) await page.clock.install({ time: FROZEN });
    await page.addInitScript(() => { try { localStorage.setItem("bioclock-finish", "moonlit"); } catch { /* none */ } });
    if (mode === "bday") {
      const exp = Math.floor(Date.now() / 1000) + 24 * 3600;
      const jwt = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USER.id, exp, role: "authenticated", aud: "authenticated", email: USER.email })}.sig`;
      const session = { access_token: jwt, refresh_token: "mock", token_type: "bearer", expires_in: 86400, expires_at: exp, user: USER };
      await page.addInitScript(([s, key]) => { localStorage.setItem("evolver-auth-token", JSON.stringify(s)); localStorage.setItem(key, "1985-01-04"); }, [session, `equilibrium_v2_birthday:${USER.id}`]);
      await page.route(/\.supabase\.co\/auth\/v1\/user/, (r) => r.fulfill({ json: USER }));
      await page.route(/\.supabase\.co\/rest\/v1\//, (r) => r.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "*/0" }, body: "[]" }));
      await page.route(/\.supabase\.co\/functions\/v1\//, (r) => r.fulfill({ json: {} }));
    }
    try {
      await page.goto(`${base}${path}`, { waitUntil: "load", timeout: 60000 });
      await page.waitForSelector(".bio-clock__dial", { timeout: 30000 });
      await page.waitForTimeout(2500);
      const tag = `clock-b-${when}${when === "frozen" ? `-${mode}` : ""}-${name}`;
      await page.screenshot({ path: `${out}/${tag}.png` });
      const stage = page.locator(".bio-clock__stage").first();
      await stage.screenshot({ path: `${out}/${tag}-dial.png` });
      const rings = await page.evaluate(() => [...document.querySelectorAll(".bio-clock__dial [data-ring]")].map((e) => e.getAttribute("data-ring")));
      const lit = await page.evaluate(() => ({
        week: [...document.querySelectorAll("[data-week-track]")].map((e) => e.getAttribute("data-lit")),
        moon: [...document.querySelectorAll("[data-moon-arc]")].map((e) => e.getAttribute("data-lit")),
        year: document.querySelector("[data-ring=year]")?.getAttribute("data-year-lit"),
      }));
      console.log(tag, JSON.stringify({ rings, lit }));
    } catch (e) { console.log(name, when, mode, "ERR", e.message.split("\n")[0]); }
    await ctx.close();
  }
}
await browser.close();
