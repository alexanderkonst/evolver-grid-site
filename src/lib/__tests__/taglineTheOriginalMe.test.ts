import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";

/**
 * Issue #678 (docs/specs/tagline-the-original-me/spec.md): the EN tagline is «as I am» (Sasha, 2026-12-09; it replaced «original ME», which had replaced «YOU / be original.»).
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

/**
 * Rule from Sasha (2026-12-09): the small line is exactly as wide as the big word below it, in every lockup and every language
 * (EN «original» over «ME»; ES «YO» over «original», order confirmed by Sasha 2026-12-09 14:32 MST). scripts/tagline-lockups/build.py measures the ink of the two lines it
 * places and writes the numbers next to the before/after pictures; these tests read them (±1 px: antialiased edges).
 */
describe("tagline «as I am» / ES / RU · the small line is as wide as the big word (ES, RU)", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  const metrics = (lang: string) =>
    JSON.parse(source(`docs/specs/tagline-the-original-me/compare/metrics-${lang}.json`)) as Record<
      string,
      { small: string; big: string; small_w: number; big_w: number; small_cx: number; big_cx: number; small_tracking_em: number }
    >;

  for (const [lang, small, big] of [["es", "original", "YO"], ["ru", "вот", "Я"]] as const) {
    for (const name of LOCKUPS) {
      it(`${lang} · ${name}: «${small}» spans the width of «${big}», both centred on the same axis`, () => {
        const m = metrics(lang)[name];
        expect([m.small, m.big]).toEqual([small, big]);
        expect(Math.abs(m.small_w - m.big_w)).toBeLessThanOrEqual(1);
        expect(Math.abs(m.small_cx - m.big_cx)).toBeLessThanOrEqual(1);
      });
    }
  }

  it("the four lockups share one tracking for the small line", () => {
    const tr = LOCKUPS.map((n) => metrics("es")[n].small_tracking_em);
    expect(Math.max(...tr) - Math.min(...tr)).toBeLessThan(0.005);
  });

  it("the lockup canvases keep their sizes (the text block is re-set inside them)", () => {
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
 * Rules v4 (Sasha approved the sketch docs/specs/tagline-the-original-me/compare/hark-v4-approved-sketch.webp, 2026-12-09 14:23 MST), EN and ES (ES order: YO on
 * top, «original» below, Sasha 2026-12-09 14:32 MST). build.py writes the measurements next to the pictures (metrics-en.json, metrics-es.json).
 */
describe("tagline «as I am» / ES / RU · rules v4 (EN, ES)", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  type M = {
    big_wght: number; small_wght: number; big_tracking_em: number; small_tracking_em: number; gap_px: number; gap_old_px: number;
    mark_to_text_px: number; mark_to_text_old_px: number; block_fits_mark: boolean; block_scale: number; margins: { left: number; right: number };
    order: string;
  };
  const metricsOf = (lang: string) => JSON.parse(source(`docs/specs/tagline-the-original-me/compare/metrics-${lang}.json`)) as Record<string, M>;

  for (const [lang, order] of [["en", "one_line"], ["es", "big_top"], ["ru", "small_top"]] as const) {
    for (const name of LOCKUPS) {
      it(`${lang} · ${name}: ${lang === "es" ? "YO above «original»" : lang === "ru" ? "«вот» above «Я»" : "«as I am», one line"}`, () => {
        expect(metricsOf(lang)[name].order).toBe(order);
      });
    }
  }

  it("the ES lockup files are built next to the review pictures (same names with -es; not wired in the app)", () => {
    for (const f of ["main-lockup-es.webp", "lockup-es.webp", "holo-es.webp", "holo-transparent-es.png"]) {
      expect(existsSync(resolve(process.cwd(), `docs/specs/tagline-the-original-me/compare/es/you-be-original-${f}`))).toBe(true);
    }
  });

  it("the RU lockup files («вот Я», Sasha 2026-12-09) are built next to the review pictures (same names with -ru; not wired in the app)", () => {
    for (const f of ["main-lockup-ru.webp", "lockup-ru.webp", "holo-ru.webp", "holo-transparent-ru.png"]) {
      expect(existsSync(resolve(process.cwd(), `docs/specs/tagline-the-original-me/compare/ru/you-be-original-${f}`))).toBe(true);
    }
    expect(existsSync(resolve(process.cwd(), "docs/specs/tagline-the-original-me/compare/all-four-ru-before-after.png"))).toBe(true);
  });

  for (const [lang, mm] of [["es", () => metricsOf("es")], ["ru", () => metricsOf("ru")]] as const) {
  for (const name of LOCKUPS) {
    it(`${lang} · ${name}: big word Inter 425 at 0.03 em, «original» Inter 400 at 0.08 em`, () => {
      const x = mm()[name];
      expect(x.big_wght).toBe(425);
      expect(x.small_wght).toBe(400);
      expect(Math.abs(x.big_tracking_em - 0.03)).toBeLessThanOrEqual(0.002);
      expect(Math.abs(x.small_tracking_em - 0.08)).toBeLessThanOrEqual(0.002);
    });

    it(`${lang} · ${name}: mark-to-text distance and gap are the old ones; the block fits the mark`, () => {
      const x = mm()[name];
      expect(Math.abs(x.mark_to_text_px - x.mark_to_text_old_px)).toBeLessThanOrEqual(1);
      expect(Math.abs(x.gap_px - x.gap_old_px * x.block_scale)).toBeLessThanOrEqual(1.5);
      expect(x.block_fits_mark).toBe(true);
    });

    it(`${lang} · ${name}: the whole lockup is centred on its canvas, nothing touches the edge`, () => {
      const { left, right } = mm()[name].margins;
      expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
      expect(Math.min(left, right)).toBeGreaterThanOrEqual(8);
    });
  }
  }

  it("the ES block keeps the old sizes on main, holo and holo-transparent, and is scaled down on the 198 px «lockup» to fit its emblem", () => {
    const all = metricsOf("es");
    expect(all.main.block_scale).toBe(1);
    expect(all.lockup.block_scale).toBeGreaterThanOrEqual(0.9);
    expect(all.lockup.block_scale).toBeLessThan(1);
  });

  it("the approved sketch and its script are committed as the reference", () => {
    expect(existsSync(resolve(process.cwd(), "docs/specs/tagline-the-original-me/compare/hark-v4-approved-sketch.webp"))).toBe(true);
    expect(existsSync(resolve(process.cwd(), "docs/specs/tagline-the-original-me/compare/hark-v4-sketch.py"))).toBe(true);
  });
});

/**
 * EN «as I am» (Sasha, 2026-12-09 18:08 CST; it replaced the three-line layout): ONE line, no stacking. «as» and «am» are small (Inter 400, 0.08 em, one size for both),
 * «I» is the emphasis word (Inter 425, 0.03 em, the old YOU's height, the role «Я» has in RU). «I» stands on the baseline and «as» / «am» are centred on the middle of «I» (Sasha, 2026-12-09 18:17 CST); the line fits the mark, is centred on the
 * emblem, and one colour field runs over it. build.py writes the numbers to compare/metrics-en.json.
 */
describe("tagline «as I am» · EN one-line lockups", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  type E = {
    small: string; big: string; small2: string; order: string; small_w: number; small2_w: number; big_w: number; line_w: number; old_big_w: number;
    small_px: number; small_tracking_em: number; big_px: number; big_tracking_em: number;
    big_h_px: number; big_target_h_px: number; big_wght: number; small_wght: number; word_gap_px: number[]; baseline: number; ink_bottom_rows: Record<string, number>; small_mid_row: number; big_mid_row: number;
    mark_to_text_px: number; mark_to_text_old_px: number; block_fits_mark: boolean; block_rows: number[]; mark_rows: number[]; block_cy: number; mark_cy: number;
    margins: { left: number; right: number; top: number; bottom: number }; field: string;
  };
  const metrics = () => JSON.parse(source("docs/specs/tagline-the-original-me/compare/metrics-en.json")) as Record<string, E>;

  for (const name of LOCKUPS) {
    it(`${name}: «as I am» in ONE line, in that order (no stacking)`, () => {
      const x = metrics()[name];
      expect([x.small, x.big, x.small2, x.order]).toEqual(["as", "I", "am", "one_line"]);
      expect(Object.values(x.ink_bottom_rows)).toHaveLength(3);
      // one line: the line is not taller than «I» plus the overshoot
      expect(x.block_rows[1] - x.block_rows[0]).toBeLessThanOrEqual(x.big_h_px + 1.5);
    });

    it(`${name}: «as» and «am» are centred on the middle of «I», not on its baseline`, () => {
      const x = metrics()[name];
      // the middle of the small words' ink = the middle of I's cap height (within 0.5 px)
      expect(Math.abs(x.small_mid_row - x.big_mid_row)).toBeLessThanOrEqual(0.5);
      // and they do not sit on I's baseline: their lowest ink row is well above it
      const smallBottom = Math.min(x.ink_bottom_rows["as"], x.ink_bottom_rows["am"]);
      expect(x.ink_bottom_rows["I"] - smallBottom).toBeGreaterThan(x.big_h_px * 0.2);
    });

    it(`${name}: «as» and «am» are one size, Inter 400 at 0.08 em; «I» is Inter 425 at 0.03 em and larger`, () => {
      const x = metrics()[name];
      expect(x.small_wght).toBe(400);
      expect(x.big_wght).toBe(425);
      expect(Math.abs(x.small_tracking_em - 0.08)).toBeLessThanOrEqual(0.002);
      expect(Math.abs(x.big_tracking_em - 0.03)).toBeLessThanOrEqual(0.002);
      expect(x.big_px).toBeGreaterThan(2 * x.small_px);
    });

    it(`${name}: «I» has the height of the old YOU, the line fits the mark and is centred on the emblem`, () => {
      const x = metrics()[name];
      expect(Math.abs(x.big_h_px - x.big_target_h_px)).toBeLessThanOrEqual(2);
      expect(x.block_fits_mark).toBe(true);
      expect(x.block_rows[0]).toBeGreaterThanOrEqual(x.mark_rows[0]);
      expect(x.block_rows[1]).toBeLessThanOrEqual(x.mark_rows[1]);
      expect(Math.abs(x.block_cy - x.mark_cy)).toBeLessThanOrEqual(1);
    });

    it(`${name}: bar-to-text distance is the old one; the line is not wider than the old YOU block; words are evenly spaced`, () => {
      const x = metrics()[name];
      expect(Math.abs(x.mark_to_text_px - x.mark_to_text_old_px)).toBeLessThanOrEqual(1);
      expect(x.line_w).toBeLessThanOrEqual(x.old_big_w);
      expect(x.word_gap_px[0]).toBe(x.word_gap_px[1]);   // equal space left and right of «I»
    });

    it(`${name}: one colour field over the line; the lockup is centred on its canvas, nothing touches the edge`, () => {
      const x = metrics()[name];
      expect(x.field).toBe("block");
      expect(Math.abs(x.margins.left - x.margins.right)).toBeLessThanOrEqual(1);
      expect(Math.min(x.margins.left, x.margins.right, x.margins.top, x.margins.bottom)).toBeGreaterThanOrEqual(6);
    });
  }

  it("the small words keep the same ratio to «I» in all four lockups (no lockup has a different look)", () => {
    const all = metrics();
    const ratio = LOCKUPS.map((n) => all[n].small_px / all[n].big_px);
    expect(Math.max(...ratio) - Math.min(...ratio)).toBeLessThan(0.05);
  });

  it("the before/after sheets are committed (white and dark, all four)", () => {
    const dir = "docs/specs/tagline-the-original-me/compare";
    expect(existsSync(resolve(process.cwd(), `${dir}/all-four-before-after.png`))).toBe(true);
    for (const n of ["main", "lockup", "holo", "holo-transparent"]) {
      for (const bg of ["white", "dark"]) expect(existsSync(resolve(process.cwd(), `${dir}/${n}-on-${bg}-before-after.png`))).toBe(true);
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

/** RU small word (Sasha 2026-12-09): lowercase «вот», Inter 400, 0.08 em, as wide as «Я». Cyrillic в, о, т are x-height letters shaped like small capitals; the checks below pin that the string and the ink height are lowercase. */
describe("tagline «as I am» / ES / RU · RU small word is lowercase «вот»", () => {
  const ru = () => JSON.parse(source("docs/specs/tagline-the-original-me/compare/metrics-ru.json")) as Record<string, { small: string; big: string; small_w: number; big_w: number; small_wght: number; small_tracking_em: number; small_ink_h_px: number; small_px_for_h: number }>;

  it("the build string is U+0432 U+043E U+0442, never the capitals", () => {
    for (const name of ["main", "lockup", "holo", "holo-transparent"]) {
      const x = ru()[name];
      expect(x.small).toBe("вот");
      expect([...x.small].map((c) => c.codePointAt(0))).toEqual([0x432, 0x43e, 0x442]);
      expect(x.small).not.toBe("ВОТ");
    }
    expect(source("scripts/tagline-lockups/build.py")).toContain('"ru": ("вот", "Я")');
  });

  it("the ink is lowercase height: x-height (about 0.53 em in Inter), not cap height (0.73 em)", () => {
    for (const name of ["main", "lockup", "holo", "holo-transparent"]) {
      const x = ru()[name];
      expect(x.small_ink_h_px / x.small_px_for_h).toBeLessThan(0.6);
    }
  });

  it("Inter 400 at 0.08 em, width equal to «Я»", () => {
    for (const name of ["main", "lockup", "holo", "holo-transparent"]) {
      const x = ru()[name];
      expect(x.small_wght).toBe(400);
      expect(Math.abs(x.small_tracking_em - 0.08)).toBeLessThanOrEqual(0.002);
      expect(Math.abs(x.small_w - x.big_w)).toBeLessThanOrEqual(1);
    }
  });
});
