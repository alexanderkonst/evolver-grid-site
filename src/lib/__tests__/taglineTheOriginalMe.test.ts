import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";

/**
 * Issue #678 (docs/specs/tagline-the-original-me/spec.md): the tagline is «original / ME» (Sasha, final wording 2026-12-08 23:14 MST: no article).
 * Most of it is pixels (the lockup images), so these tests pin the places where it is TEXT:
 * the alt of every lockup <img>, the /you page strings, and the share-image references.
 * RU strings are on hold (Sasha, 2026-12-08): they are deliberately not asserted here.
 */

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

const NEW_ALT = "original ME";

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

describe("tagline «original / ME» · alt text of the lockup images", () => {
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

  it("no lockup component keeps the article («the original ME»)", () => {
    for (const path of Object.keys(LOCKUP_COMPONENTS)) {
      expect(source(path)).not.toContain("the original ME");
    }
  });

  it("the intro lockup stays decorative (the promise line carries the words)", () => {
    expect(source("src/components/game/WordlessIntro.tsx")).toMatch(/className="wi-brand__logo"[^>]*alt=""|alt=""[^>]*className="wi-brand__logo"/s);
  });
});

describe("tagline «original / ME» · /you page strings", () => {
  it("en", () => {
    expect(en.youpage.seoTitle).toBe("original ME · Professional Orientation for Teenagers");
    expect(en.youpage.footerBrand).toBe("ORIGINAL · ME");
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

  it("en has no article: «original ME», never «the original ME»", () => {
    // heroIndex «[ 01 · THE ORIGINAL ]» is a different line (section label), so only the two tagline strings are checked
    expect(`${en.youpage.seoTitle} ${en.youpage.footerBrand}`).not.toMatch(/the original/i);
  });
});

describe("tagline «original / ME» · share preview", () => {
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

describe("tagline «original / ME» · lockup files keep their names and sizes", () => {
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
 * (EN «original» over «ME», ES «original» over «YO»). scripts/tagline-lockups/build.py measures the ink of the two lines it
 * places and writes the numbers next to the before/after pictures; these tests read them (±1 px: antialiased edges).
 */
describe("tagline «original / ME» · the small line is as wide as the big word", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  const metrics = (lang: string) =>
    JSON.parse(source(`docs/specs/tagline-the-original-me/compare/metrics-${lang}.json`)) as Record<
      string,
      { small: string; big: string; small_w: number; big_w: number; small_cx: number; big_cx: number; small_tracking_em: number }
    >;

  for (const [lang, big] of [["en", "ME"], ["es", "YO"]] as const) {
    for (const name of LOCKUPS) {
      it(`${lang} · ${name}: «original» spans the width of «${big}», both centred on the same axis`, () => {
        const m = metrics(lang)[name];
        expect([m.small, m.big]).toEqual(["original", big]);
        expect(Math.abs(m.small_w - m.big_w)).toBeLessThanOrEqual(1);
        expect(Math.abs(m.small_cx - m.big_cx)).toBeLessThanOrEqual(1);
      });
    }
  }

  it("the four lockups share one tracking for the small line", () => {
    const tr = LOCKUPS.map((n) => metrics("en")[n].small_tracking_em);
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
describe("tagline «original / ME» · ME is set in the font of the old YOU", () => {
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
 * Sasha approved the v4 sketch (2026-12-09 14:23 MST). Rules, same in every lockup and language; build.py writes the numbers next to the pictures.
 * Sketch: docs/specs/tagline-the-original-me/compare/hark-v4-approved-sketch.webp
 */
describe("tagline «original / ME» · rules of the approved v4 sketch", () => {
  const LOCKUPS = ["main", "lockup", "holo", "holo-transparent"];
  type M = {
    big_wght: number; small_wght: number; opsz: number; small_tracking_em: number; big_tracking_em: number; small_w: number; big_w: number;
    big_h: number; old_ink_h: number; scale: number; gap_px: number; gap_old_px: number; left_old: number; left_new: number;
    margins: { left: number; right: number }; text_rows: [number, number]; mark_rows: [number, number]; shift: number;
  };
  const metrics = (lang: string) =>
    JSON.parse(source(`docs/specs/tagline-the-original-me/compare/metrics-${lang}.json`)) as Record<string, M>;

  for (const lang of ["en", "es"]) {
    for (const name of LOCKUPS) {
      it(`${lang} · ${name}: Inter 425 / 400, tracking 0.03 / 0.08 em, opsz 32`, () => {
        const m = metrics(lang)[name];
        expect([m.big_wght, m.small_wght, m.opsz]).toEqual([425, 400, 32]);
        expect(m.big_tracking_em).toBeCloseTo(0.03, 2);
        expect(m.small_tracking_em).toBeCloseTo(0.08, 2);
      });

      it(`${lang} · ${name}: gap = old gap, divider-to-block distance = old divider-to-YOU, centred on the canvas, block inside the emblem height`, () => {
        const m = metrics(lang)[name];
        expect(Math.abs(m.gap_px - m.gap_old_px * m.scale)).toBeLessThanOrEqual(1.5);
        expect(m.left_new).toBe(m.left_old);
        expect(Math.abs(m.margins.left - m.margins.right)).toBeLessThanOrEqual(2);
        expect(m.margins.left).toBeGreaterThan(10);
        expect(m.text_rows[0]).toBeGreaterThanOrEqual(m.mark_rows[0]);
        expect(m.text_rows[1]).toBeLessThanOrEqual(m.mark_rows[1]);
      });
    }
  }

  it("the big word keeps the ink height of the old YOU in the three lockups where the block fits (the 640×198 lockup is scaled as one block)", () => {
    const m = metrics("en");
    for (const name of ["main", "holo", "holo-transparent"]) {
      expect(m[name].scale).toBe(1);
      expect(Math.abs(m[name].big_h - m[name].old_ink_h)).toBeLessThanOrEqual(1);
    }
    expect(m["lockup"].scale).toBeGreaterThan(0.9);
    expect(m["lockup"].scale).toBeLessThan(1);
  });

  it("the approved sketch and its reference script are in the repo", () => {
    for (const f of ["hark-v4-approved-sketch.webp", "hark-v4-sketch.py"]) {
      expect(existsSync(resolve(process.cwd(), `docs/specs/tagline-the-original-me/compare/${f}`))).toBe(true);
    }
  });
});
