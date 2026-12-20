// Row 19, judge-FAIL fix (2026-12-20): signed-out pass of the four places at 1280 and 390 with ?clockBirthday=1985-01-04. Usage: node render-judge-fix.mjs <base-url> <out-dir> <tag>. Edit the playwright-core import path for your checkout.
import { chromium } from "/home/runner/work/evolver-grid-site/evolver-grid-site/node_modules/playwright-core/index.mjs";
const [base, out, tag] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const places=[["village","/village"],["stage","/equilibrium"],["product","/preview/equilibrium-v2"],["profile","/preview/clock-profile"]];
for (const [w,h] of [[1280,800],[390,844]]) for (const [n,p] of places) {
  const ctx = await browser.newContext({ viewport:{width:w,height:h}, timezoneId:"America/Mazatlan", deviceScaleFactor:2, locale: process.env.LOC||"en-US" });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-20T14:40:00-07:00") });
  await page.route(/\.supabase\.co\//, (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto(base+p+"?clockBirthday=1985-01-04", { waitUntil:"load", timeout:60000 });
  await page.waitForSelector(".bio-clock__dial", { state:"attached", timeout:30000 }).catch(()=>console.log("noclock",n,w));
  await page.waitForTimeout(2500);
  await page.locator(".bio-clock__stage").first().scrollIntoViewIfNeeded().catch(()=>{});
  await page.screenshot({ path:`${out}/${tag}-${n}-${w}.jpg`, type:"jpeg", quality:80 });
  const r = await page.evaluate(() => { const c=document.querySelector(".bio-clock__crown"); const q=(e)=>{const b=e?.getBoundingClientRect(); return b&&[Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)]}; const cx=c.getBoundingClientRect(); const el=document.elementFromPoint(cx.left+cx.width/2, cx.top+cx.height/2); const bd=document.querySelector(".clock-backdrop"); return {btn:q(c), vw:innerWidth, atCentre: el===c || c.contains(el), lit:[...document.querySelectorAll("[data-finish-point]")].filter(g=>g.getAttribute("data-lit")==="true").map(g=>g.getAttribute("data-finish-point")), year: document.querySelector("[data-ring=year]")?.getAttribute("data-year-lit"), bg: bd&&bd.getAttribute("data-bg"), bgLoaded: bd&&[...bd.querySelectorAll("img")].filter(i=>i.currentSrc).map(i=>i.currentSrc.replace(/^.*stage\//,"")), dial: Math.round(document.querySelector(".bio-clock__stage").getBoundingClientRect().width)}; });
  console.log(n,w,JSON.stringify(r));
  if (n==="stage"||n==="village") { // press the crown by a real click at its centre, then read the finish and the lit dot
    const box = await page.locator(".bio-clock__crown").boundingBox();
    for (let i=0;i<3;i++){ await page.mouse.click(box.x+box.width/2, box.y+box.height/2); await page.waitForTimeout(700);
      const s = await page.evaluate(()=>({finish:document.querySelector("[data-finish]")?.getAttribute("data-finish"), lit:[...document.querySelectorAll("[data-finish-point]")].filter(g=>g.getAttribute("data-lit")==="true").map(g=>g.getAttribute("data-finish-point")), bg:document.querySelector(".clock-backdrop")?.getAttribute("data-bg")}));
      console.log("  click",i+1,JSON.stringify(s)); if(n==="stage") await page.screenshot({ path:`${out}/${tag}-${n}-${w}-press${i+1}.jpg`, type:"jpeg", quality:75 }); }
  }
  await ctx.close();
}
await browser.close();
