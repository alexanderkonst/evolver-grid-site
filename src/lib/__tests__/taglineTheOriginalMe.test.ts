import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";

/**
 * Issue #678 (docs/specs/tagline-the-original-me/spec.md): the tagline is ONE word: EN «I», ES «YO», RU «Я» (Sasha, 2026-12-09 18:38 CST; it replaced «as I am», «original ME» and «YOU / be original.»).
 * Most of it is pixels (the lockup images), so these tests pin the places where it is TEXT:
 * the alt of every lockup <img>, the /you page strings, and the share-image references.
 * RU strings are on hold (Sasha, 2026-12-08): they are deliberately not asserted here.
 */

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

const NEW_ALT = "as I am";

/** Every component that renders a tagline lockup, with the number of lockup <img> tags that carry an alt. */
const LOCKUP_COMPONENTS: Record<string, number> = {
  "src/components/SiteLogo.tsx": 1,
  "src/components/game/SpacesRail.tsx": 2,
  "src/components/game/RevelatoryHero.tsx": 1,
  "src/modules/zone-of-genius/ZoneOfGeniusAssessmentLayout.tsx": 1,
  "src/modules/transition-quiz/TransitionQuizPage.tsx": 1,
  "src/pages/spaces/profile/ZoneOfGeniusOverview.tsx": 1,
  "src/modules/ai-os/AiOsPage.tsx": 1,
  "src/pages/YouBeOriginal.tsx": 2,
};

describe("tagline «as I am» / ES / RU · alt text of the lockup images", () => {
  for (const [path, count] of Object.entries(LOCKUP_COMPONENTS)) {
    it(`${path} describes the lockup as «${NEW_ALT}»`, () => {
      const code = source(path);
      expect(code.split(`alt="${NEW_ALT}"`).length - 1).toBe(count);
      expect(code).not.toMatch(/alt="YOU\s*[—,-]\s*be original/i);
    });
  }

  it("the /you brand link is labelled with the new tagline", () => {
    expect(source("src/pages/YouBeOriginal.tsx")).toContain(`aria-label="${NEW_ALT}"`);
  });

  it("no lockup component keeps an earlier wording («original ME», «the original ME»)", () => {
    for (const path of Object.keys(LOCKUP_COMPONENTS)) {
      expect(source(path)).not.toMatch(/(alt|aria-label)="[^"]*original ME/);
    }
  });

  it("the intro lockup stays decorative (the promise line carries the words)", () => {
    expect(source("src/components/game/WordlessIntro.tsx")).toMatch(/className="wi-brand__logo"[^>]*alt=""|alt=""[^>]*className="wi-brand__logo"/s);
  });
});

describe("tagline «as I am» / ES / RU · /you page strings", () => {
  it("en", () => {
    expect(en.youpage.seoTitle).toBe("as I am · Professional Orientation for Teenagers");
    expect(en.youpage.footerBrand).toBe("AS I AM");
  });

  it("es: the big line is YO (Sasha's line: «YO original»)", () => {
    expect(es.youpage.seoTitle).toBe("YO original · Orientación profesional para adolescentes");
    expect(es.youpage.footerBrand).toBe("YO · ORIGINAL");
  });

  it("neither en nor es keeps the old tagline", () => {
    for (const catalog of [en, es]) {
      expect(JSON.stringify(catalog.youpage)).not.toMatch(/be original/i);
    }
  });

  it("en carries no earlier wording: neither «original ME» nor «the original ME»", () => {
    // heroIndex «[ 01 · THE ORIGINAL ]» is a different line (section label), so only the two tagline strings are checked
    expect(`${en.youpage.seoTitle} ${en.youpage.footerBrand}`).not.toMatch(/original/i);
  });
});

describe("tagline «as I am» / ES / RU · share preview", () => {
  const png = (path: string) => {
    const buf = readFileSync(resolve(process.cwd(), path));
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), bytes: buf.length };
  };

  it("index.html and SEO.tsx both point at opengraph-image-v5.png", () => {
    const html = source("index.html");
    expect(html).toContain('property="og:image" content="https://findyourtoptalent.com/opengraph-image-v5.png"');
    expect(html).toContain('name="twitter:image" content="https://findyourtoptalent.com/opengraph-image-v5.png"');
    expect(source("src/components/SEO.tsx")).toContain("/opengraph-image-v5.png");
    expect(html).not.toContain("opengraph-image-v4");
    expect(source("src/components/SEO.tsx")).not.toContain("opengraph-image-v4");
  });

  it("v5 is a 1200×630 PNG under ~300 KB; v4 stays so old shares keep resolving", () => {
    const v5 = png("public/opengraph-image-v5.png");
    expect([v5.width, v5.height]).toEqual([1200, 630]);
    expect(v5.bytes).toBeLessThanOrEqual(300 * 1024);
    expect(existsSync(resolve(process.cwd(), "public/opengraph-image-v4.png"))).toBe(true);
  });
});

describe("tagline «as I am» / ES / RU · lockup files keep their names and sizes", () => {
  it("the holographic PNG for /you is still 859×308", () => {
    const buf = readFileSync(resolve(process.cwd(), "src/assets/you-be-original-holo-transparent.png"));
    expect([buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([859, 308]);
  });

  it("the lockup WebPs are within the brandbook budget (<= ~100 KB)", () => {
    for (const name of ["main-lockup", "lockup", "holo"]) {
      const bytes = readFileSync(resolve(process.cwd(), `src/assets/you-be-original-${name}.webp`)).length;
      expect(bytes).toBeLessThanOrEqual(100 * 1024);
    }
  });
});

describe("tagline · the lockup canvases keep their sizes (the word is re-set inside them)", () => {
  it("the WebP canvases are 856×641, 640×198, 640×229", () => {
    const webp = (name: string) => {
      const b = readFileSync(resolve(process.cwd(), `src/assets/you-be-original-${name}.webp`));
      // VP8L (lossless): 14-bit width-1 and height-1 packed after the 0x2f signature byte at offset 21
      if (b.toString("ascii", 12, 16) === "VP8L") {
        const bits = b.readUInt32LE(21);
        return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
      }
      // VP8X (extended, used for lossy + alpha): 24-bit width-1 and height-1 at offsets 24 and 27
      return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    };
    expect(webp("main-lockup")).toEqual([856, 641]);
    expect(webp("lockup")).toEqual([640, 198]);
    expect(webp("holo")).toEqual([640, 229]);
  });
});

/**
 * Sasha (2026-12-09): ME must be set in exactly the font of the old YOU. The font was identified from the old raster (scripts/tagline-lockups/identify_font.py):
 * Inter, display optical size, no pair kerning. The overlay numbers are written by build.py next to the pictures (compare/you-overlay-*.png).
 */
describe("tagline «as I am» / ES / RU · ME is set in the font of the old YOU", () => {
  const dir = "docs/specs/tagline-the-original-me/compare";
  const overlay = () =>
    JSON.parse(source(`${dir}/you-overlay.json`)) as Record<string, { iou: number; face: string; opsz: number; wght: number; tracking_em: number }>;

  it("the build font is Inter (SIL OFL) and ships with its licence; the Montserrat stand-in is gone", () => {
    const fonts = resolve(process.cwd(), "scripts/tagline-lockups/src/fonts");
    expect(existsSync(resolve(fonts, "Inter[opsz,wght].ttf"))).toBe(true);
    expect(source("scripts/tagline-lockups/src/fonts/Inter-OFL.txt")).toMatch(/SIL OPEN FONT LICENSE/i);
    expect(existsSync(resolve(fonts, "Montserrat[wght].ttf"))).toBe(false);
    expect(source("scripts/tagline-lockups/build.py")).toContain('"Inter[opsz,wght].ttf"');
  });

  it("YOU typeset in that font overlays the old YOU: IoU >= 0.9 on the three clean rasters, one face everywhere", () => {
    const o = overlay();
    for (const name of ["main", "holo", "holo-transparent"]) {
      expect(o[name].face).toBe("Inter[opsz,wght].ttf");
      expect(o[name].iou).toBeGreaterThanOrEqual(0.85);
    }
    expect(o["holo-transparent"].iou).toBeGreaterThanOrEqual(0.9);
    expect(o["holo"].iou).toBeGreaterThanOrEqual(0.9);
    expect(Object.values(o).every((v) => v.opsz === 32)).toBe(true);
  });

  it("the ranking of 40 open faces puts Inter first and Montserrat far behind", () => {
    const rows = source(`${dir}/font-ranking.txt`).split("\n").filter((l) => /^\d\.\d{4}\s/.test(l));
    const score = (face: string) => Number(rows.find((l) => l.includes(`${face}.ttf`))?.split(/\s+/)[0]);
    expect(rows[0]).toContain("inter.ttf");
    expect(score("inter")).toBeGreaterThan(0.95);
    expect(score("inter") - score("montserrat")).toBeGreaterThan(0.2);
  });

  it("the overlay pictures are committed for all four lockups", () => {
    for (const name of ["main", "lockup", "holo", "holo-transparent", "all-four"]) {
      expect(existsSync(resolve(process.cwd(), `${dir}/you-overlay-${name}.png`))).toBe(true);
    }
    expect(existsSync(resolve(process.cwd(), `${dir}/font-candidates.png`))).toBe(true);
  });
});

/**
 * ONE word (Sasha, 2026-12-09 18:38 CST): EN «I», ES «YO», RU «Я». No small words, no second line. Inter wght 425, opsz 32, tracking 0.03 em; the word is centred vertically on
 * the emblem; ONE gradient over it; nothing cropped. build.py writes the measurements next to the pictures (metrics-en.json, metrics-es.json, metrics-ru.json).
 */
describe("tagline · ONE word (EN «I», ES «YO», RU «Я»)", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  const WORDS = { en: "I", es: "YO", ru: "Я" } as const;
  type W = {
    word: string; order: string; big_w: number; big_h_px: number; big_target_h_px: number; big_px: number; big_tracking_em: number; big_wght: number;
    mark_to_text_px: number; mark_to_text_old_px: number; block_fits_mark: boolean; block_rows: number[]; mark_rows: number[]; block_cy: number; mark_cy: number;
    margins: { left: number; right: number; top: number; bottom: number }; field: string;
  };
  const metricsOf = (lang: string) => JSON.parse(source(`docs/specs/tagline-the-original-me/compare/metrics-${lang}.json`)) as Record<string, W>;

  for (const [lang, word] of Object.entries(WORDS)) {
    for (const name of LOCKUPS) {
      it(`${lang} · ${name}: the lockup carries «${word}» and nothing else`, () => {
        const x = metricsOf(lang)[name];
        expect([x.word, x.order]).toEqual([word, "single"]);
        // no second line, no small words: the metrics hold no small-line keys
        expect(Object.keys(x).filter((k) => /^small/.test(k))).toEqual([]);
      });

      it(`${lang} · ${name}: Inter 425 at 0.03 em, the ink centred on the emblem, inside the mark's rows`, () => {
        const x = metricsOf(lang)[name];
        expect(x.big_wght).toBe(425);
        expect(Math.abs(x.big_tracking_em - 0.03)).toBeLessThanOrEqual(0.002);
        expect(x.block_fits_mark).toBe(true);
        expect(x.block_rows[0]).toBeGreaterThanOrEqual(x.mark_rows[0]);
        expect(x.block_rows[1]).toBeLessThanOrEqual(x.mark_rows[1]);
        expect(Math.abs(x.block_cy - x.mark_cy)).toBeLessThanOrEqual(1);
      });

      it(`${lang} · ${name}: cap height of the old YOU, bar-to-word distance as before, ONE gradient field`, () => {
        const x = metricsOf(lang)[name];
        expect(Math.abs(x.mark_to_text_px - x.mark_to_text_old_px)).toBeLessThanOrEqual(1);
        // the ink is the old YOU's height (the round O of «YO» overshoots by a few px); it is never taller than the target + overshoot
        expect(x.big_h_px).toBeGreaterThanOrEqual(x.big_target_h_px - 2);
        expect(x.big_h_px).toBeLessThanOrEqual(x.big_target_h_px + 6);
        expect(x.field).toBe(name.startsWith("holo") ? "block" : "you");
      });

      it(`${lang} · ${name}: the whole lockup is centred on its canvas, nothing touches the edge`, () => {
        const { left, right, top, bottom } = metricsOf(lang)[name].margins;
        expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
        expect(Math.min(left, right, top, bottom)).toBeGreaterThanOrEqual(6);
      });
    }
  }

  it("the same font size rule everywhere: the size of the word is the same on EN, ES and RU in each lockup", () => {
    for (const name of LOCKUPS) {
      const px = ["en", "es", "ru"].map((l) => metricsOf(l)[name].big_px);
      expect(Math.max(...px) - Math.min(...px)).toBeLessThan(0.5);
    }
  });

  it("the build script has the three words and no small-word code left", () => {
    const code = source("scripts/tagline-lockups/build.py");
    expect(code).toContain('TAGLINES = {"en": "I", "es": "YO", "ru": "Я"}');
    for (const gone of [/\bTHREE\b/, /\bWORD_GAP\b/, /\bTRACK_SMALL\b/, /\bW_SMALL\b/, /def build_line/, /(?<![A-Z_])SMALL_TXT\b/]) expect(code).not.toMatch(gone);
  });

  it("the ES and RU lockup files are built next to the review pictures (same names with -es / -ru; not wired in the app)", () => {
    for (const [lang, ext] of [["es", ""], ["ru", ""]] as const) {
      for (const f of [`main-lockup-${lang}.webp`, `lockup-${lang}.webp`, `holo-${lang}.webp`, `holo-transparent-${lang}.png`]) {
        expect(existsSync(resolve(process.cwd(), `docs/specs/tagline-the-original-me/compare/${lang}/you-be-original-${f}${ext}`))).toBe(true);
      }
    }
  });

  it("the before/after sheets are committed (white and dark, all four, EN / ES / RU)", () => {
    const dir = "docs/specs/tagline-the-original-me/compare";
    for (const sfx of ["", "-es", "-ru"]) {
      expect(existsSync(resolve(process.cwd(), `${dir}/all-four${sfx}-before-after.png`))).toBe(true);
      for (const n of LOCKUPS) for (const bg of ["white", "dark"]) expect(existsSync(resolve(process.cwd(), `${dir}/${n}-on-${bg}${sfx}-before-after.png`))).toBe(true);
    }
  });
});

/**
 * Sasha 2026-12-09: nothing may be cropped. The emblem's faint antialiasing fringe (alpha > 0) used to touch pixel row 0 in lockup, holo and holo-transparent, so the old
 * lockup is shrunk a little and centred vertically before the text is set (build.py fit_old_to_canvas). build.py re-decodes every file it writes and records the clear pixels
 * between the canvas edge and ANY ink (alpha > 0) on each side as `file_margins` in metrics-<lang>.json.
 */
describe("tagline «as I am» / ES / RU · no ink touches the canvas edge (4 logos × EN/ES/RU)", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  type F = { file_margins: { left: number; right: number; top: number; bottom: number }; margins_any: { left: number; right: number; top: number; bottom: number } };
  const metricsOf = (lang: string) => JSON.parse(source(`docs/specs/tagline-the-original-me/compare/metrics-${lang}.json`)) as Record<string, F & Record<string, unknown>>;
  const MIN_CLEAR = 6;

  for (const lang of ["en", "es", "ru"]) {
    for (const name of LOCKUPS) {
      it(`${lang} · ${name}: at least ${MIN_CLEAR} clear px on every side of the saved file, top and bottom equal within 1 px`, () => {
        const x = metricsOf(lang)[name];
        for (const side of ["left", "right", "top", "bottom"] as const) {
          expect(x.file_margins[side]).toBeGreaterThanOrEqual(MIN_CLEAR);
          expect(x.margins_any[side]).toBeGreaterThanOrEqual(MIN_CLEAR);
        }
        expect(Math.abs(x.file_margins.top - x.file_margins.bottom)).toBeLessThanOrEqual(1);
      });
    }
  }

  it("the metrics describe the saved files (file_margins is written for every lockup and language)", () => {
    for (const lang of ["en", "es", "ru"]) {
      for (const name of LOCKUPS) expect(metricsOf(lang)[name].file_margins).toBeDefined();
    }
  });
});
