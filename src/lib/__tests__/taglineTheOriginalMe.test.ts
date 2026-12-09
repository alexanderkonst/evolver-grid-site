import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";

/**
 * Issue #678 (docs/specs/tagline-the-original-me/spec.md): the tagline is «the original / ME».
 * Most of it is pixels (the lockup images), so these tests pin the places where it is TEXT:
 * the alt of every lockup <img>, the /you page strings, and the share-image references.
 * RU strings are on hold (Sasha, 2026-12-08): they are deliberately not asserted here.
 */

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

const NEW_ALT = "the original ME";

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

describe("tagline «the original / ME» · alt text of the lockup images", () => {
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

  it("the intro lockup stays decorative (the promise line carries the words)", () => {
    expect(source("src/components/game/WordlessIntro.tsx")).toMatch(/className="wi-brand__logo"[^>]*alt=""|alt=""[^>]*className="wi-brand__logo"/s);
  });
});

describe("tagline «the original / ME» · /you page strings", () => {
  it("en", () => {
    expect(en.youpage.seoTitle).toBe("the original ME · Professional Orientation for Teenagers");
    expect(en.youpage.footerBrand).toBe("THE ORIGINAL · ME");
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
});

describe("tagline «the original / ME» · share preview", () => {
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

describe("tagline «the original / ME» · lockup files keep their names and sizes", () => {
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
