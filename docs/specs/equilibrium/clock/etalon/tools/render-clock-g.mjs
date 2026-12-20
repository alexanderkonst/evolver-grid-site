// Clock G (issue #778, last step of row 19): the browser pass of all 18 L-items at 390 and 1280 on every place of the live clock.
// Usage: node render-clock-g.mjs <base-url> <out-dir>   (playwright-core + a system Chromium, like render-clock-f.mjs)
// Places: /village, /equilibrium (stage), /preview/equilibrium-v2 (the product page, the same EquilibriumV2Page as the gated /build/equilibrium),
// /game/me/overview (the profile; behind the player gate: with a mocked signed-in player it may open, if not it is reported).
// Frozen etalon time 2026-12-05T17:27:00-07:00, America/Mazatlan, signed-in mock with birthday 1985-01-04 (so the Year lights what is lived), DPR 2.
// Per place and width: Moonlit page + dial crop, then the crown is pressed twice (Wheel, Dry) with a page and a dial crop each, and one JSON record
// with everything the L-items need: DOM rings, plates / dividers / backdrops under the words, lit shares, crown hit and dots, backdrop picture per finish,
// the clay tile file the browser really loaded, the open icon, the wordmark, the emblem, the guilloché, the element checklist (L-18).
// Nothing leaves the machine: every backend call is answered locally.
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

const [base = "http://127.0.0.1:8190", out = "/tmp/shots-g"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const USER = { id: "00000000-0000-0000-0000-000000000497", aud: "authenticated", role: "authenticated", email: "smoke@example.com", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00.000Z" };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const places = [["village", "/village"], ["stage", "/equilibrium"], ["product", "/preview/equilibrium-v2"], ["profile", "/game/me/overview"]]
  .filter(([n]) => !process.env.ONLY || process.env.ONLY.split(",").includes(n));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium", args: ["--no-sandbox"] });
const report = [];

const probe = () => {
  const q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)];
  const dialEl = q(".bio-clock__dial"), stage = q(".bio-clock__stage");
  const dial = stage.getBoundingClientRect();
  const rect = (r) => r && { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom) };
  const crown = q(".bio-clock__crown-hit")?.getBoundingClientRect();
  const dots = qa("[data-finish-point]").map((g) => { const r = g.querySelector(".bio-clock__crown-gem").getBoundingClientRect(); return [g.getAttribute("data-finish-point"), g.getAttribute("data-lit"), Math.round((r.x + r.width / 2 - dial.x) / dial.width * 2000) / 10, Math.round((r.y + r.height / 2 - dial.y) / dial.height * 2000) / 10]; });
  const centre = dialEl.querySelector('[data-ring="centre"]');
  const words = [...(centre?.querySelectorAll("text") ?? [])].map((t) => ({ text: t.textContent, fill: getComputedStyle(t).fill, fontFamily: getComputedStyle(t).fontFamily.split(",")[0], fontWeight: getComputedStyle(t).fontWeight, size: Math.round(t.getBoundingClientRect().height * 10) / 10 }));
  const platesDiv = qa(".bio-clock__stage [class*=plate], .bio-clock__disc [class*=plate]").filter((e) => !e.closest(".bio-clock__guilloche"));
  const plateInfo = platesDiv.map((e) => ({ cls: e.className, bg: getComputedStyle(e).backgroundImage.slice(0, 90), display: getComputedStyle(e).display }));
  const wordmark = dialEl.querySelector(".bio-clock__word-ring, [data-clay-word]") ?? q("[data-clay-word]");
  const tile = q(".bio-clock__tile");
  const clayImgs = performance.getEntriesByType("resource").map((r) => r.name).filter((n) => /clay-(moonlit|wheel|dry)/.test(n)).map((n) => n.replace(/^.*\/clay\//, ""));
  const bd = q(".clock-backdrop");
  const open = q(".bio-clock__open");
  const sw = (s) => (dialEl.querySelector(s) ? 1 : 0);
  return {
    finish: q("[data-finish]")?.getAttribute("data-finish"),
    dialPx: Math.round(dial.width),
    rings: [...dialEl.querySelectorAll("[data-ring]")].map((e) => e.getAttribute("data-ring")),
    ringCountVisibleCycles: ["year", "moon", "week"].filter((r) => dialEl.querySelector(`[data-ring="${r}"]`)).length,
    dayRing: qa('.bio-clock__dial [data-ring="day"], [data-day-ring], .bio-clock__view-toggle, .bio-clock__stage [data-view]').length,
    lit: {
      week: qa("[data-week-track]").map((e) => e.getAttribute("data-lit")),
      moon: qa("[data-moon-arc]").map((e) => e.getAttribute("data-lit")),
      year: q("[data-ring=year]")?.getAttribute("data-year-lit"),
    },
    moonPhasesInOrder: qa("[data-moon-segment]").map((e) => e.getAttribute("data-moon-phase")),
    crownHit: rect(crown), viewport: [innerWidth, innerHeight],
    crownHitInsideViewport: !!crown && crown.left >= 0 && crown.right <= innerWidth && crown.top >= -1e6, // horizontal: the page scrolls, a profile dial may sit below the first screen
    dotsInDialUnits: dots,
    words, centreChildren: centre ? [...centre.children].map((c) => c.tagName.toLowerCase()) : null,
    plateDivs: plateInfo,
    centreBackdrops: (centre ? [...centre.querySelectorAll("rect,line,[filter],[mask]")].length : -1),
    guilloche: { present: !!q(".bio-clock__guilloche"), rings: q(".bio-clock__guilloche")?.children.length ?? 0, pitchPx: q(".bio-clock__guilloche")?.getAttribute("data-pitch-px") },
    emblem: !!q(".bio-clock__emblem"), emblemPx: Math.round((q(".bio-clock__emblem")?.getBoundingClientRect().width ?? 0) * 10) / 10,
    wordmark: !!wordmark, wordmarkLetters: dialEl.querySelectorAll(".bio-clock__word-ring").length,
    rimSeam: sw(".bio-clock__rim-seam"),
    yearTrack: sw(".bio-clock__year-track"), yearLit: sw(".bio-clock__year-lit"), birthdayDot: sw(".bio-clock__year-birthday, [data-birthday-dot]"), yearSpark: sw(".bio-clock__year-spark, [data-now-spark]"),
    moons: qa("[data-moon-segment] image, .bio-clock__dial image").length, currentMoon: sw("[data-moon]"),
    planetsOnPage: qa('.bio-clock__symbols img, [data-ring="symbols"] image, [data-ring="symbols"] img').length,
    clay: { tile: tile?.getAttribute("data-tile"), requested: [...new Set(clayImgs)], tileCssPx: tile ? Math.round(parseFloat(getComputedStyle(tile).backgroundSize) || 0) : null, bgSize: tile ? getComputedStyle(tile).backgroundSize : null },
    backdrop: bd ? { place: bd.getAttribute("data-place"), bg: bd.getAttribute("data-bg"), finish: bd.getAttribute("data-finish"), layersOn: [...bd.querySelectorAll("[data-bg-layer]")].filter((l) => l.getAttribute("data-on") === "true").map((l) => l.getAttribute("data-bg-layer")), loaded: [...bd.querySelectorAll("img")].filter((i) => i.currentSrc).map((i) => i.currentSrc.replace(/^.*\/stage\//, "")) } : null,
    openIcon: open ? { ...rect(open.getBoundingClientRect()), href: open.getAttribute("href"), aria: open.getAttribute("aria-label"), pills: qa(".bio-clock__door").length } : { pills: qa(".bio-clock__door").length },
    pillsByText: qa("a,button").filter((a) => /Open Equilibrium\s*(→|$)/.test(a.textContent ?? "") && (a.textContent ?? "").trim().length > 1 && !a.getAttribute("aria-label")?.startsWith("Open")).length,
    pageScrollW: document.documentElement.scrollWidth,
  };
};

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
      const ok = await page.waitForSelector(".bio-clock__dial", { state: "attached", timeout: 25000 }).then(() => true, () => false);
      if (!ok) { console.log(tag, "NO CLOCK (url:", page.url().replace(base, ""), ")"); report.push({ tag, noClock: true, url: page.url().replace(base, "") }); await page.screenshot({ path: `${out}/page-${tag}-noclock.jpg`, type: "jpeg", quality: 70 }); await ctx.close(); continue; }
      await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(2200);
      const rec = { tag, url: page.url().replace(base, ""), finishes: {} };
      for (let i = 0; i < 3; i++) {
        const p = await page.evaluate(probe);
        rec.finishes[p.finish] = p;
        await page.screenshot({ path: `${out}/page-${tag}-${p.finish}.jpg`, type: "jpeg", quality: 85 });
        await page.locator(".bio-clock__stage").first().screenshot({ path: `${out}/dial-${tag}-${p.finish}.png` });
        if (i < 2) { await page.locator(".bio-clock__crown-hit").first().click(); await page.waitForTimeout(900); }
      }
      // after the third press the crown must be back on Moonlit (L-1: the three finishes cycle)
      await page.locator(".bio-clock__crown-hit").first().click(); await page.waitForTimeout(700);
      rec.afterThreeMorePressesFinish = await page.evaluate(() => document.querySelector("[data-finish]")?.getAttribute("data-finish"));
      rec.persistedFinish = await page.evaluate(() => localStorage.getItem("bioclock-finish"));
      report.push(rec);
      console.log(tag, "ok", Object.keys(rec.finishes).join(","), rec.url);
    } catch (e) { console.log(tag, "ERR", String(e).split("\n")[0]); report.push({ tag, error: String(e).split("\n")[0] }); }
    await ctx.close();
  }
}
// L-3 at the other densities: the tile file the browser really requests, per finish, at 1280 DPR 1/2/3 and 390 DPR 1/2/3 (the stage)
const clay = [];
for (const [w, h] of [[390, 844], [1280, 800]]) {
  for (const dpr of [1, 2, 3]) {
    for (const finish of ["moonlit", "wheel", "dry"]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, timezoneId: "America/Mazatlan", deviceScaleFactor: dpr });
      const page = await ctx.newPage();
      await page.addInitScript((f) => { try { localStorage.setItem("bioclock-finish", f); } catch { /* none */ } }, finish);
      const seen = [];
      page.on("response", (r) => { const m = /clay\/(clay-[a-z]+(?:-1536)?\.webp)/.exec(r.url()); if (m) seen.push(m[1]); });
      try {
        await page.goto(`${base}/equilibrium`, { waitUntil: "load", timeout: 60000 });
        await page.waitForSelector(".bio-clock__tile", { timeout: 20000 }); await page.waitForTimeout(1200);
        const px = {};
        for (const f of new Set(seen)) px[f] = await page.evaluate(async (u) => { const i = new Image(); i.src = `/assets/equilibrium/clay/${u}`; await i.decode(); return i.naturalWidth; }, f);
        const tileFile = seen.filter((f) => f.includes(finish)).pop();
        const drawnDevicePx = 512 * dpr;
        clay.push({ w, dpr, finish, file: tileFile, sourcePx: px[tileFile], drawnDevicePx, ratio: tileFile ? Math.round(px[tileFile] / drawnDevicePx * 100) / 100 : null });
      } catch (e) { clay.push({ w, dpr, finish, error: String(e).split("\n")[0] }); }
      await ctx.close();
    }
  }
}
writeFileSync(`${out}/report.json`, JSON.stringify({ places: report, clay }, null, 1));
for (const c of clay) console.log("clay", JSON.stringify(c));
await browser.close();
