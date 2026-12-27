// Run: npm i playwright-core in a scratch dir, then `node walk.mjs <outdir>` (needs a Chromium at /usr/bin/chromium).
import { chromium } from "playwright-core";
import fs from "node:fs";

const BASE = "https://findyourtoptalent.com";
const OUT = process.argv[2];
const ROUTES = [
  ["home", "/"], ["village", "/village"], ["forum", "/village/forum"], ["waterfall", "/village/waterfall"],
  ["ai", "/ai"], ["excalibur", "/excalibur"], ["stone", "/stone"], ["stone-game", "/game/stone"],
  ["shop", "/game/marketplace/shop"], ["equilibrium", "/equilibrium"],
];
const WIDTHS = [[390, 844], [1366, 768]];
const LANGS = ["", "/ru", "/es"];
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const results = [];
for (const [name, path] of ROUTES) for (const [w, h] of WIDTHS) for (const lang of LANGS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errors = [], failed = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 160)); });
  page.on("pageerror", e => errors.push("pageerror: " + String(e.message).slice(0, 160)));
  page.on("response", r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url().slice(0, 110)}`); });
  const url = BASE + (lang && path === "/" ? lang : lang + path);
  let status = null, ok = true;
  try {
    const resp = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    status = resp?.status();
  } catch (e) { ok = false; errors.push("nav: " + e.message.slice(0, 100)); }
  await page.waitForTimeout(1500);
  const m = await page.evaluate(() => {
    const vw = window.innerWidth;
    const body = document.body;
    const sideways = document.documentElement.scrollWidth - vw;
    const overflowing = [];
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (el.children.length === 0 && el.textContent.trim() && (el.scrollWidth > el.clientWidth + 1) && cs.overflowX !== "visible" && cs.textOverflow !== "ellipsis")
        overflowing.push((el.tagName + "." + String(el.className).slice(0, 40) + " «" + el.textContent.trim().slice(0, 30) + "»"));
      else if (r.right > vw + 1 && el.children.length === 0 && el.textContent.trim() && cs.position !== "fixed")
        overflowing.push("offscreen " + el.tagName + " «" + el.textContent.trim().slice(0, 30) + "»");
    }
    const small = [];
    for (const el of document.querySelectorAll("a[href],button,[role=button],input,select,textarea,[tabindex]:not([tabindex='-1'])")) {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
      if (r.bottom < 0 || r.top > 20000) continue;
      if (r.width < 44 || r.height < 44) small.push(el.tagName + " «" + (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 24) + "» " + Math.round(r.width) + "x" + Math.round(r.height));
    }
    const text = body.innerText || "";
    const raw = [...new Set(text.match(/\b[a-z][A-Za-z0-9]*(?:\.[a-z][A-Za-z0-9_]*){1,4}\b/g) || [])]
      .filter(s => /^(common|nav|game|village|home|ai|shop|forum|stone|excalibur|equilibrium|waterfall|ui|errors?|buttons?|labels?|pages?|spaces?|clock|moon|auth|profile|quest|market|onboarding|landing|hero|cta|footer|header)\./.test(s));
    const imgs = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.getBoundingClientRect().width > 0).map(i => (i.currentSrc || i.src).slice(0, 100));
    return { sideways, overflowing: overflowing.slice(0, 6), nOver: overflowing.length, small: small.slice(0, 8), nSmall: small.length, raw, imgs, title: document.title, h1: (document.querySelector("h1")?.textContent || "").trim().slice(0, 60), textLen: text.length, finalPath: location.pathname, is404: /404|not found|page doesn.t exist/i.test(text.slice(0, 600)), lang: document.documentElement.lang, snippet: text.replace(/\s+/g, " ").slice(0, 140) };
  });
  const tag = `${name}${lang.replace("/", "-") || "-en"}-${w}`;
  await page.screenshot({ path: `${OUT}/${tag}.png`, fullPage: false });
  results.push({ name, path, lang: lang || "en", w, url, status, ok, errors: [...new Set(errors)].slice(0, 5), nErr: errors.length, failed: [...new Set(failed)].slice(0, 4), ...m, shot: tag + ".png" });
  console.log(tag, status, "final:" + m.finalPath, "err:" + errors.length, "side:" + m.sideways, "small:" + m.nSmall, "raw:" + m.raw.length, "img:" + m.imgs.length, "404:" + m.is404);
  await ctx.close();
}
fs.writeFileSync(OUT + "/results.json", JSON.stringify(results, null, 1));
await browser.close();
