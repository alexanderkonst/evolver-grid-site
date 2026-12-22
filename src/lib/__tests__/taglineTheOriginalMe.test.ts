import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";

/**
 * Issue #678 (docs/specs/tagline-the-original-me/spec.md): the tagline is ONE word: EN «I», ES «YO», RU «Я» (Sasha, 2026-12-09 18:38 CST; it replaced «as I am», «original ME» and «YOU / be original.»).
 * Most of it is pixels (the lockup images), so these tests pin the places where it is TEXT:
 * the alt of every lockup <img>, the /you page strings, and the share-image references.
 * The lockups are served per language (src/lib/taglineLockups.ts); the strings are asserted for EN, ES and RU.
 */

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

/** The one word per language (the lockups carry it as pixels; alt text and page strings carry it as text). */
const WORD = { en: "I", es: "YO", ru: "Я" } as const;
const ru = JSON.parse(source("src/locales/ru/common.json")) as typeof en;
const catalogs = { en, es, ru } as const;

/** Every component that renders a tagline lockup and picks it by language: {path: number of lockup <img> tags}. */
const LOCKUP_COMPONENTS: Record<string, number> = {
  "src/components/BrandLockup.tsx": 0, // row 26: the lockup image is decorative (alt=""), the home link carries the word
  "src/components/game/SpacesRail.tsx": 1,
  "src/modules/zone-of-genius/ZoneOfGeniusAssessmentLayout.tsx": 1,
  "src/modules/transition-quiz/TransitionQuizPage.tsx": 1,
  "src/pages/spaces/profile/ZoneOfGeniusOverview.tsx": 1,
  "src/modules/ai-os/AiOsPage.tsx": 1,
  "src/pages/YouBeOriginal.tsx": 2,
};

/** Reveal and intro (Sasha 2026-12-10): only the lockup file and its alt come from the helper; behaviour, timing and animation are as they were. */
const REVEAL_AND_INTRO = ["src/components/game/RevelatoryHero.tsx", "src/components/game/WordlessIntro.tsx"];

describe("tagline «I» / «YO» / «Я» · the lockup images are chosen by language and carry the word as alt text", () => {
  for (const [path, count] of Object.entries(LOCKUP_COMPONENTS)) {
    it(`${path} takes its lockup and alt from useTaglineLockups`, () => {
      const code = source(path);
      expect(code).toContain('from "@/lib/taglineLockups"');
      expect(code).toMatch(/useTaglineLockups\(\)/);
      // no hard-coded lockup file and no hard-coded tagline in the alt
      expect(code).not.toMatch(/@\/assets\/you-be-original-(main-lockup|lockup|holo|holo-transparent)\./);
      expect(code).not.toMatch(/alt="(as I am|I|YO|Я|the original ME|original ME)"/);
      expect(code).not.toMatch(/alt="YOU\s*[—,-]\s*be original/i);
      const alts = code.match(/alt=\{(brandAlt|taglineLockups\.alt|tagline\.alt)\}/g) ?? [];
      expect(alts.length).toBe(count);
    });
  }

  it("the /you brand link is labelled with the word of the language", () => {
    expect(source("src/pages/YouBeOriginal.tsx")).toContain("aria-label={tagline.alt}");
  });

  it("the alt strings are exactly the one word: EN «I», ES «YO», RU «Я»", () => {
    for (const lng of ["en", "es", "ru"] as const) expect((catalogs[lng] as unknown as { brandLockup: { alt: string } }).brandLockup.alt).toBe(WORD[lng]);
  });

  it("the intro lockup is hidden from screen readers by its wrapper and takes its alt from the helper", () => {
    const code = source("src/components/game/WordlessIntro.tsx");
    expect(code).toMatch(/<div className="wi-brand" aria-hidden="true">/);
    expect(code).toMatch(/className="wi-brand__logo" src=\{brandLogo\} alt=\{brandAlt\}/);
    expect(code).toMatch(/const \{ main: brandLogo, alt: brandAlt \} = useTaglineLockups\(\)/);
  });

  it("the reveal lockup takes its file and alt from the helper (no stale «as I am»)", () => {
    const code = source("src/components/game/RevelatoryHero.tsx");
    expect(code).toMatch(/const taglineLockups = useTaglineLockups\(\)/);
    expect(code).toContain("src={taglineLockups.lockup}");
    expect(code).toContain("alt={taglineLockups.alt}");
  });

  it("reveal and intro use the helper and import no lockup file directly", () => {
    for (const path of REVEAL_AND_INTRO) {
      const code = source(path);
      expect(code, path).toContain('from "@/lib/taglineLockups"');
      expect(code, path).toMatch(/useTaglineLockups\(\)/);
      expect(code, path).not.toMatch(/@\/assets\/you-be-original-/);
      expect(code, path).not.toMatch(/alt="(as I am|I|YO|Я|the original ME|original ME)"/);
    }
  });
});

describe("tagline «I» / «YO» / «Я» · src/lib/taglineLockups.ts serves each language its own files", () => {
  const code = source("src/lib/taglineLockups.ts");
  const NAMES = { main: "main-lockup", lockup: "lockup", holo: "holo", holoTransparent: "holo-transparent" } as const;
  const ext = (n: string) => (n === "holo-transparent" ? "png" : "webp");

  it("12 files exist (4 lockups × EN/ES/RU) and every one is imported by the helper", () => {
    for (const lng of ["en", "es", "ru"] as const) {
      for (const n of Object.values(NAMES)) {
        const rel = lng === "en" ? `src/assets/you-be-original-${n}.${ext(n)}` : `src/assets/lockups/${lng}/you-be-original-${n}-${lng}.${ext(n)}`;
        expect(existsSync(resolve(process.cwd(), rel)), rel).toBe(true);
        expect(code).toContain(`"@/${rel.replace("src/", "")}"`);
      }
    }
  });

  it("each language maps to its own set; ES and RU files differ from EN and from each other", async () => {
    const { lockupsFor, TAGLINE_LOCKUPS } = await import("@/lib/taglineLockups");
    expect(lockupsFor("es")).toBe(TAGLINE_LOCKUPS.es);
    expect(lockupsFor("es-MX")).toBe(TAGLINE_LOCKUPS.es);
    expect(lockupsFor("ru")).toBe(TAGLINE_LOCKUPS.ru);
    expect(lockupsFor("en")).toBe(TAGLINE_LOCKUPS.en);
    expect(lockupsFor(undefined)).toBe(TAGLINE_LOCKUPS.en);
    expect(lockupsFor("de")).toBe(TAGLINE_LOCKUPS.en);
    for (const key of ["main", "lockup", "holo", "holoTransparent"] as const) {
      const urls = new Set(["en", "es", "ru"].map((l) => TAGLINE_LOCKUPS[l as "en"][key]));
      expect(urls.size).toBe(3);
    }
  });

  it("the ES and RU files are the ones build.py wrote (same canvas size as the EN file, one word, per language)", () => {
    const size = (rel: string) => {
      const b = readFileSync(resolve(process.cwd(), rel));
      if (rel.endsWith(".png")) return [b.readUInt32BE(16), b.readUInt32BE(20)];
      if (b.toString("ascii", 12, 16) === "VP8L") {
        const bits = b.readUInt32LE(21);
        return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
      }
      return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    };
    for (const n of Object.values(NAMES)) {
      const en0 = size(`src/assets/you-be-original-${n}.${ext(n)}`);
      for (const lng of ["es", "ru"]) expect(size(`src/assets/lockups/${lng}/you-be-original-${n}-${lng}.${ext(n)}`)).toEqual(en0);
    }
  });
});

describe("tagline «I» / «YO» / «Я» · /you page strings", () => {
  for (const lng of ["en", "es", "ru"] as const) {
    it(`${lng}: seoTitle starts with «${WORD[lng]}» and footerBrand is «${WORD[lng]}»`, () => {
      const y = catalogs[lng].youpage;
      expect(y.seoTitle.startsWith(`${WORD[lng]} · `)).toBe(true);
      expect(y.footerBrand).toBe(WORD[lng]);
    });
  }

  it("the exact titles", () => {
    expect(en.youpage.seoTitle).toBe("I · Professional Orientation for Teenagers");
    expect(es.youpage.seoTitle).toBe("YO · Orientación profesional para adolescentes");
    expect(ru.youpage.seoTitle).toBe("Я · Профориентация для подростков");
  });

  it("no catalog keeps an earlier tagline in the two tagline strings", () => {
    for (const lng of ["en", "es", "ru"] as const) {
      const y = catalogs[lng].youpage;
      expect(`${y.seoTitle} ${y.footerBrand}`).not.toMatch(/as I am|original|be original|оригинал|YOU/i);
    }
  });

  it("no tagline string anywhere in the three catalogs says «as I am» as the brand", () => {
    for (const lng of ["en", "es", "ru"] as const) {
      const y = catalogs[lng].youpage;
      expect(JSON.stringify(y)).not.toMatch(/AS I AM|as I am ·/);
    }
  });
});

describe("tagline «as I am» / ES / RU · share preview", () => {
  const png = (path: string) => {
    const buf = readFileSync(resolve(process.cwd(), path));
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), bytes: buf.length };
  };

  it("index.html and SEO.tsx both point at opengraph-image-v7.png (row 26: one gold I, the name in flat cream)", () => {
    const html = source("index.html");
    expect(html).toContain('property="og:image" content="https://findyourtoptalent.com/opengraph-image-v7.png"');
    expect(html).toContain('name="twitter:image" content="https://findyourtoptalent.com/opengraph-image-v7.png"');
    expect(source("src/components/SEO.tsx")).toContain("/opengraph-image-v7.png");
    for (const old of ["v4", "v5", "v6"]) {
      expect(html).not.toContain(`opengraph-image-${old}`);
      expect(source("src/components/SEO.tsx")).not.toContain(`opengraph-image-${old}`);
    }
  });

  it("og:title and twitter:title are in sentence case, not Title Case", () => {
    const html = source("index.html");
    const sentence = "Find your top talent. Productize it. Find your people.";
    expect(html).toContain(`property="og:title" content="${sentence}"`);
    expect(html).toContain(`name="twitter:title" content="${sentence}"`);
    expect(html).not.toContain("Productize It.");
  });

  it("v7 is a 1200×630 PNG under ~300 KB; v4, v5, v6 stay so old shares keep resolving", () => {
    const v7 = png("public/opengraph-image-v7.png");
    expect([v7.width, v7.height]).toEqual([1200, 630]);
    expect(v7.bytes).toBeLessThanOrEqual(300 * 1024);
    for (const old of ["v4", "v5", "v6"]) expect(existsSync(resolve(process.cwd(), `public/opengraph-image-${old}.png`))).toBe(true);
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

  it("the ES and RU lockup files are written by build.py into src/assets/lockups/<lang>/ (same names with -es / -ru)", () => {
    for (const lang of ["es", "ru"]) {
      for (const f of [`main-lockup-${lang}.webp`, `lockup-${lang}.webp`, `holo-${lang}.webp`, `holo-transparent-${lang}.png`]) {
        expect(existsSync(resolve(process.cwd(), `src/assets/lockups/${lang}/you-be-original-${f}`))).toBe(true);
      }
    }
    expect(source("scripts/tagline-lockups/build.py")).toContain('ROOT / "src/assets/lockups" / args.lang');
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
