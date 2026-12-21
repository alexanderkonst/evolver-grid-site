// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BiologicClock, { crownHit, FINISHES, type ClockPlace, type Finish } from "../BiologicClock";

/**
 * Clock F (issue #806, roadmap row 19), §0.2: the parity test at 390 and 1280 on every place.
 *
 * `BiologicClock.parity.test.tsx` (Clock E) renders every place at ONE size and checks the mount list. This file renders every place at the dial size it really
 * has at 390 px and at 1280 px wide (measured in a real browser, `etalon/render-clock-f/report.json`, `e2e/tests/clock-parity.spec.ts`) and checks that
 * it is the same clock: the same drawing in the dial's own 200-unit coordinates, with only the lines §0.2 / K-ONE-2 allow to differ.
 *
 * Allowed differences, and nothing else: a) the dial's size in px (`--bc-size`); b) the centre words (font size and squeeze by size); the rose's ring count
 * (L-9: constant on-screen pitch); d) the crown's hit rect (L-6, 44 … 56 × 64 px); L-17: the open icon is not on the stage. The test strips exactly these and
 * compares the rest byte for byte.
 *
 * The English fallbacks, like BiologicClock.test.tsx.
 */
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: "1985-01-04", loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

// Saturday 2026-12-05, 17:27 on the player's own clock: the moment of Sasha's picture (§0.1). Built from local parts so that it is Saturday evening in whatever time zone runs the test (the Week starts at the player's own Monday 00:00, L-12).
const FROZEN = new Date(2026, 11, 5, 17, 27, 0);
beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(FROZEN); localStorage.clear(); });
afterEach(() => { vi.useRealTimers(); });

/** The dial's CSS size in each place at each viewport width, measured in Chromium (Clock E and F renders): the Village watch is fixed, the product page scales its clock ×1.12, the stage fits its box. */
const PLACES: { place: ClockPlace; at: Record<390 | 1280, { size: number | string; px: number }> }[] = [
  { place: "village", at: { 390: { size: 200, px: 200 }, 1280: { size: 200, px: 200 } } },
  { place: "profile", at: { 390: { size: 200, px: 200 }, 1280: { size: 320, px: 320 } } },
  { place: "product", at: { 390: { size: 300, px: 300 }, 1280: { size: 336, px: 336 } } },
  { place: "stage", at: { 390: { size: 323, px: 323 }, 1280: { size: 768, px: 768 } } },
];
const WIDTHS = [390, 1280] as const;

/** The connected clock reads the clay from the remembered key (`bioclock-finish`), like every page does; `finish` sets it for one drawing. */
const draw = (place: ClockPlace, size: number | string, finish: Finish = "moonlit") => {
  localStorage.setItem("bioclock-finish", finish);
  return renderToStaticMarkup(<MemoryRouter><BiologicClock place={place} placement="card" size={size} /></MemoryRouter>);
};

/** The clock with the K-ONE-2 / L-17 lines taken out: what is left must be the same in every place at every size. */
const sameClock = (html: string) =>
  html
    .replace(/style="--bc-size:[^"]*"/g, "") // a) the size
    .replace(/<text\b[^>]*>.*?<\/text>/gs, "") // b) the centre words (size, squeeze)
    .replace(/<g class="bio-clock__guilloche"[^>]*>.*?<\/g>/s, "") // the rose: constant on-screen pitch, so its line count follows the size
    .replace(/<rect class="bio-clock__crown-hit"[^>]*\/?>(<\/rect>)?/g, "") // d) the crown's hit rect
    .replace(/(class="bio-clock__crown bio-clock__crown--control") style="[^"]*"/, "$1") // d) … and the button that is that rect (its box in % of the dial)
    .replace(/(<svg class="bio-clock__crown-svg"[^>]*?) style="[^"]*"/, "$1")
    .replace(/<a [^>]*class="bio-clock__open"[^>]*>.*?<\/a>/s, "") // L-17: no icon on the stage
    .replace(/ has-open/g, "")
    .replace(/-?\d+\.\d{3,}/g, (n) => String(Math.round(Number(n) * 100) / 100));

describe("Clock F · §0.2: every place, at 390 and 1280, is the same clock", () => {
  it("the baseline is a real drawing, not an empty string", () => {
    expect(sameClock(draw("village", 200)).length).toBeGreaterThan(5000);
  });

  for (const w of WIDTHS) {
    for (const { place, at } of PLACES) {
      it(`${place} at ${w} px wide (dial ${at[w].px} px) draws the Village's clock, byte for byte, bar the allowed lines`, () => {
        expect(sameClock(draw(place, at[w].size))).toBe(sameClock(draw("village", 200)));
      });
    }
  }

  it("the three cycles only, in every place and size: Year, Moon, Week (L-11), no Day ring, no divider in the centre (L-8), no plate or backdrop under the words (L-7)", () => {
    for (const w of WIDTHS) {
      for (const { place, at } of PLACES) {
        const html = draw(place, at[w].size);
        const rings = [...html.matchAll(/data-ring="(\w+)"/g)].map((m) => m[1]).filter((r) => r !== "symbols" && r !== "centre");
        expect(rings, `${place} ${w}`).toEqual(["year", "moon", "week"]);
        expect(html, `${place} ${w}: no Day ring`).not.toMatch(/data-ring="day"/);
        const from = html.indexOf('data-ring="centre"');
        const centre = html.slice(from, html.indexOf("</svg>", from)); // the dial's centre group, not the crown's own svg after it
        expect(centre, `${place} ${w}: nothing but words and the emblem in the centre`).not.toMatch(/<rect|<line|<polyline|backdrop|filter:\s*blur|data-plate/);
      }
    }
  });

  it("L-12 lit = lived, in all three cycles, in every place: Saturday 17:27 → Mon..Fri whole, Sat about 72%, Sun dark; the Year from the birthday; the Moon from Intending", () => {
    for (const w of WIDTHS) {
      for (const { place, at } of PLACES) {
        const html = draw(place, at[w].size);
        const weekRing = html.slice(html.indexOf('data-ring="week"'), html.indexOf('data-ring="symbols"'));
        const lit = [...weekRing.matchAll(/<g class="[^"]*"[^>]*?data-lit="([\d.]+)"/g)].map((m) => Number(m[1]));
        expect(lit, `${place} ${w}: seven Week inlays`).toHaveLength(7);
        {
          expect(lit.slice(0, 5), `${place} ${w}: Mon..Fri`).toEqual([1, 1, 1, 1, 1]);
          expect(lit[5], `${place} ${w}: Saturday`).toBeGreaterThan(0.6);
          expect(lit[5], `${place} ${w}: Saturday`).toBeLessThan(0.85);
          expect(lit[6], `${place} ${w}: Sunday`).toBe(0);
        }
        // the Year: birthday 1985-01-04, so on 2026-12-05 about 92% of the year since 4 January is lived
        const year = Number(/data-year-lit="([\d.]+)"/.exec(html)?.[1]);
        expect(year, `${place} ${w}: year lit`).toBeGreaterThan(0.9);
        expect(year, `${place} ${w}: year lit`).toBeLessThan(0.94);
      }
    }
  });

  it("L-5, L-6: the three crown dots sit at the same centres in every place, size and finish (±0.5 unit); the crown's hit rect is 44 … 56 × 64 px, inside the dial's box", () => {
    const dots = (html: string) => [...html.matchAll(/data-finish-point="(\w+)"[^>]*data-cx="([\d.]+)" data-cy="([\d.]+)"/g)].map((m) => [m[1], Number(m[2]), Number(m[3])] as const);
    const ref = dots(draw("village", 200, "moonlit"));
    expect(ref).toHaveLength(3);
    expect(new Set(ref.map(([, x]) => x)).size, "one vertical column").toBe(1);
    expect(ref.find(([f]) => f === "dry")![2], "the middle dot is on the crown's axis (y 100)").toBeCloseTo(100, 1);
    for (const finish of FINISHES) {
      for (const w of WIDTHS) {
        for (const { place, at } of PLACES) {
          const got = dots(draw(place, at[w].size, finish));
          got.forEach(([name, x, y], i) => {
            expect(Math.abs(x - ref[i][1]), `${place} ${w} ${finish} ${name} x`).toBeLessThanOrEqual(0.5);
            expect(Math.abs(y - ref[i][2]), `${place} ${w} ${finish} ${name} y`).toBeLessThanOrEqual(0.5);
          });
        }
      }
    }
    for (const w of WIDTHS) {
      for (const { place, at } of PLACES) {
        const u = at[w].px / 200;
        const hit = crownHit(u);
        expect(hit.w * u, `${place} ${w}: hit width`).toBeGreaterThanOrEqual(44 - 0.01);
        expect(hit.w * u, `${place} ${w}: hit width`).toBeLessThanOrEqual(56 + 0.01);
        expect(hit.h * u, `${place} ${w}: hit height`).toBeCloseTo(64, 1);
        // the hit rect's right edge is at most 9 px past the crown's end, so on the Village (the watch stands 20 px from the screen edge) it stays on screen
        expect((hit.x + hit.w - 210) * u, `${place} ${w}: past the crown`).toBeLessThanOrEqual(9.01);
      }
    }
  });

  it("L-17: the open icon is in every place but the stage, at every size, one link to /equilibrium; the stage has none", () => {
    for (const w of WIDTHS) {
      for (const { place, at } of PLACES) {
        const html = draw(place, at[w].size);
        expect(html.match(/class="bio-clock__open"/g)?.length ?? 0, `${place} ${w}`).toBe(place === "stage" ? 0 : 1);
        if (place !== "stage") expect(html, `${place} ${w}`).toContain('href="/equilibrium"');
        expect(html, `${place} ${w}: no pill`).not.toContain("bio-clock__door");
      }
    }
  });
});
