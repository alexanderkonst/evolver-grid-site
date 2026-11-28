// STAND-IN: pre-renders the Biologic clock's word ring (one transparent PNG per finish) in Philosopher with headless Chromium; `to-webp.py` turns
// the PNGs into WebP. To be replaced by the hand-carved v5 lettering (src/carve7.py, which needs carve4.py). The emblem is built by `emblem.py`.
// Usage: node scripts/bioclock-assets/render.mjs <font-dir> <out-dir>   (font-dir holds Philosopher-Bold.ttf)
// Build-time only: the runtime has no SVG filters, no canvas, no font for the word ring.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [fontDir = "/tmp/font", outDir = "/tmp/bioclock-render"] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });

const WORD = "ЭКВИЛИБРИУМ";
const R = 68.8; // letter centre radius, of 200
const H = 8.2; // letter (cap) height, of 200
const CAP = 0.66; // Philosopher's cap height / em
const SIZE = H / CAP;
const TRACK = 0.3 * H; // tracking 0.30 of the letter height
const BASE = R - H / 2; // baseline radius: the letters stand on it, outwards
const START = 3.2; // units from 12 o'clock, so the first letter clears the top seam

// Carved look per finish: the cut's floor colour, the light edge on the lower right, the shadow on the upper-left wall (one light, upper left).
const FINISHES = {
  moonlit: { floor: "rgba(8,10,16,0.62)", edge: "rgba(228,236,255,0.42)", wall: "rgba(0,0,0,0.75)" },
  wheel: { floor: "rgba(62,45,31,0.5)", edge: "rgba(255,247,232,0.7)", wall: "rgba(36,24,14,0.6)" },
  dry: { floor: "rgba(70,52,38,0.5)", edge: "rgba(255,248,236,0.72)", wall: "rgba(40,28,18,0.6)" },
};

const wordSvg = ({ floor, edge, wall }) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="1000" height="1000">
  <defs>
    <path id="arc" d="M100 ${100 - BASE} A${BASE} ${BASE} 0 1 1 99.99 ${100 - BASE}"/>
    <filter id="wall" x="-5%" y="-5%" width="110%" height="110%">
      <feFlood flood-color="#000" result="c"/>
      <feComposite in="c" in2="SourceAlpha" operator="out" result="outside"/>
      <feOffset in="outside" dx="0.55" dy="0.7" result="shift"/>
      <feGaussianBlur in="shift" stdDeviation="0.3" result="blur"/>
      <feComposite in="blur" in2="SourceAlpha" operator="in"/>
    </filter>
  </defs>
  <g font-family="PhilosopherBold" font-size="${SIZE.toFixed(3)}" letter-spacing="${TRACK.toFixed(3)}" text-anchor="start">
    <text fill="${edge}" transform="translate(0.45 0.6)"><textPath href="#arc" startOffset="${START}">${WORD}</textPath></text>
    <text fill="${floor}"><textPath href="#arc" startOffset="${START}">${WORD}</textPath></text>
    <g filter="url(#wall)" opacity="1" style="color:${wall}"><text fill="${wall}"><textPath href="#arc" startOffset="${START}">${WORD}</textPath></text></g>
  </g>
</svg>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const shoot = async (svg, file, px, extraCss = "") => {
  const page = await browser.newPage({ viewport: { width: px, height: px }, deviceScaleFactor: 1 });
  const font = pathToFileURL(resolve(fontDir, "Philosopher-Bold.ttf")).href;
  const html = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:PhilosopherBold;src:url("${font}")}html,body{margin:0;background:transparent}svg{display:block}${extraCss}</style>${svg}`;
  const htmlPath = resolve(outDir, `${file}.html`);
  writeFileSync(htmlPath, html);
  await page.goto(pathToFileURL(htmlPath).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(outDir, `${file}.png`), omitBackground: true });
  await page.close();
};
for (const [name, look] of Object.entries(FINISHES)) await shoot(wordSvg(look), `wordmark-${name}`, 1000);
await browser.close();
console.log("rendered to", outDir);
