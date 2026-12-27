// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2 } from "@/lib/equilibrium-cycles";
import { yearLivedTurn } from "@/lib/clockLived";
import { BiologicClockFace, crownHit, previewBirthday, FINISHES, MOON_SEAM, YEAR } from "../BiologicClock";

/**
 * The judge's FAIL of row 19 (2026-12-20 14:40 MST, docs/02-strategy/judge-verdicts.md#row-19), one test per fix:
 * L-5/L-6 (one amber dot; the crown button is the hit rect), L-11/L-12/L-15 (the Year is a visible outer ring and lights the lived part), RU/ES strings.
 */

// the test t() returns the English default, like the other clock tests; the locale files are read directly below
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) => String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));

afterEach(() => cleanup());

const NOW = new Date(2026, 11, 20, 14, 40).getTime(); // Sunday 2026-12-20, the judge's pass

const draw = (extra: Record<string, unknown> = {}) =>
  render(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(NOW, "1985-01-04")} nowMs={NOW} birthday="1985-01-04" size={200} onCycleFinish={() => {}} {...extra} />
    </MemoryRouter>,
  );

describe("L-6 · the crown button is the hit rect, above the dial (judge: «covered by the dial SVG, ~10-15 px»)", () => {
  it("the button's box in % of the dial equals the hit rect, and is at least 44 x 44 CSS px at every dial size", () => {
    for (const size of [200, 300, 340, 768]) {
      const u = size / 200;
      const { container } = draw({ size });
      const btn = container.querySelector<HTMLButtonElement>("button.bio-clock__crown")!;
      const pct = (name: string) => parseFloat(new RegExp(`${name}:\\s*([\\d.-]+)%`).exec(btn.getAttribute("style")!)![1]);
      const hit = crownHit(u);
      const wPx = (pct("width") / 100) * size;
      const hPx = (pct("height") / 100) * size;
      expect(wPx, `${size}px wide`).toBeGreaterThanOrEqual(44 - 0.2);
      expect(wPx, `${size}px wide max`).toBeLessThanOrEqual(56 + 0.2);
      expect(hPx, `${size}px tall`).toBeGreaterThanOrEqual(44);
      expect(hPx, `${size}px tall max`).toBeLessThanOrEqual(64 + 0.2);
      expect((pct("left") / 100) * 200).toBeCloseTo(hit.x, 0);
      expect(((pct("top") + pct("height") / 2) / 100) * 200).toBeCloseTo(100, 0); // centred on the crown's axis
    }
  });

  it("the drawing inside it is shifted back, so the crown and the dots keep their place in the 200-unit dial", () => {
    const { container } = draw({ size: 200 });
    const btn = container.querySelector<HTMLButtonElement>("button.bio-clock__crown")!;
    const svg = btn.querySelector<SVGSVGElement>("svg.bio-clock__crown-svg")!;
    const num = (el: Element, name: string) => parseFloat(new RegExp(`${name}:\\s*([\\d.-]+)%`).exec(el.getAttribute("style")!)![1]);
    // the svg's left edge is the dial's left edge: button left + svg left (in button widths) = 0
    expect((num(btn, "left") / 100) * 200 + ((num(svg, "left") / 100) * (num(btn, "width") / 100) * 200)).toBeCloseTo(0, 1);
    expect((num(svg, "width") / 100) * (num(btn, "width") / 100)).toBeCloseTo(1, 2); // the svg is exactly one dial wide
  });

  it("CSS: the control button takes the taps, the drawing inside takes none", () => {
    const css = readFileSync(resolve(process.cwd(), "src/components/game/BiologicClock.css"), "utf8");
    expect(css).toMatch(/\.bio-clock__crown--control \{[^}]*pointer-events: auto/s);
    expect(css).toMatch(/\.bio-clock__crown-svg \{[^}]*pointer-events: none/s);
  });
});

describe("L-5 · one amber dot, fixed positions (judge: «two dots are amber, the lit pair changes with the finish»)", () => {
  it("every finish lights exactly one dot, the active one; the centres are the same for all three", () => {
    const centres = new Set<string>();
    for (const finish of FINISHES) {
      const { container } = draw({ finish });
      const pts = [...container.querySelectorAll("[data-finish-point]")];
      expect(pts.filter((p) => p.getAttribute("data-lit") === "true").map((p) => p.getAttribute("data-finish-point"))).toEqual([finish]);
      centres.add(pts.map((p) => `${p.getAttribute("data-cx")},${p.getAttribute("data-cy")}`).join("|"));
      cleanup();
    }
    expect(centres.size).toBe(1);
  });
});

describe("L-11 / L-12 / L-15 · the Year is the visible outer ring and lights what is lived", () => {
  it("2026-12-20 with a 4 January birthday: the lit arc is about 96% of the ring", () => {
    expect(yearLivedTurn(NOW, "1985-01-04")).toBeGreaterThan(0.95);
    expect(yearLivedTurn(NOW, "1985-01-04")).toBeLessThan(0.97);
    const { container } = draw();
    expect(Number(container.querySelector("[data-ring=year]")!.getAttribute("data-year-lit"))).toBeCloseTo(0.96, 2);
  });

  it("the Year is the outermost ring in the DOM order and sits outside the Moon ring (its band starts outside the Moon's outer edge), inside the seam", () => {
    const { container } = draw();
    const rings = [...container.querySelectorAll("[data-ring]")].map((e) => e.getAttribute("data-ring"));
    expect(rings.slice(0, 3)).toEqual(["year", "moon", "week"]);
    expect(YEAR.r - YEAR.trackW / 2).toBeGreaterThan(84 + 7.5); // Moon ring centre 84, stroke 15
    expect(YEAR.r + YEAR.trackW / 2).toBeLessThan(MOON_SEAM.rimR); // the track's outer edge stays inside the seam line
  });

  it("a guest sees the Year track too: a dark groove and a silver wire drawn at 0.8 opacity, so it reads as a ring on every clay", () => {
    const { container } = draw({ birthday: null });
    const track = container.querySelector(".bio-clock__year-track")!;
    const circles = [...track.querySelectorAll("circle")];
    expect(circles).toHaveLength(2);
    expect(Number(circles[0].getAttribute("stroke-opacity"))).toBeGreaterThanOrEqual(0.7);
    expect(Number(circles[1].getAttribute("stroke-opacity"))).toBeGreaterThanOrEqual(0.7);
    expect(Number(circles[1].getAttribute("stroke-width"))).toBeGreaterThanOrEqual(0.5);
  });

  it("`?clockBirthday=` previews the Year for a guest: a real calendar date only", () => {
    expect(previewBirthday("?clockBirthday=1985-01-04")).toBe("1985-01-04");
    expect(previewBirthday("")).toBeNull();
    expect(previewBirthday("?clockBirthday=1985-13-04")).toBeNull();
    expect(previewBirthday("?clockBirthday=1985-02-30")).toBeNull();
    expect(previewBirthday("?clockBirthday=jan-4")).toBeNull();
  });
});

describe("L-16 · the current moon sits IN its Moon-ring inlay; Sunday's orange disc is the Sun (today's planet), on the Week ring", () => {
  it("the current moon's glow is centred 1.5 units inside the Moon ring's radius (84); today's planet (the Sun on a Sunday) is centred on the Week ring's radius (56)", () => {
    const { container } = draw();
    const dist = (el: Element) => Math.hypot(Number(el.getAttribute("cx")) - 100, Number(el.getAttribute("cy")) - 100);
    const moonGlow = container.querySelector('.bio-clock__moon circle[fill*="bc-glow-moon"]')!;
    expect(dist(moonGlow)).toBeCloseTo(84 - 1.5, 1);
    const sunGlow = container.querySelector('.bio-clock__planet circle[fill*="bc-glow-week"]')!;
    expect(dist(sunGlow)).toBeCloseTo(56, 1);
    // the orange disc over Sunday's inlay is the Sun photo: the planet of Sunday, in the 7th (last) Week segment
    expect(container.querySelector('[data-week-segment="6"] image[data-sun-mask]')).toBeTruthy();
  });
});

describe("RU / ES: the three leftover strings are translated", () => {
  const read = (l: string) => JSON.parse(readFileSync(resolve(process.cwd(), `src/locales/${l}/common.json`), "utf8")).village.clock;
  const en = read("en");
  for (const l of ["ru", "es"] as const) {
    it(`${l}: tooltip «Your year, from your birthday», the planet names («Sun»), the crown's aria «Clock finish: …» and the clay names`, () => {
      const c = read(l);
      for (const key of ["yearFrom", "yearEmpty", "finish"] as const) {
        expect(typeof c[key], key).toBe("string");
        expect(c[key], key).not.toBe(en[key]);
      }
      expect(c.finish).toContain("{{name}}");
      for (const f of ["moonlit", "wheel", "dry"]) expect(c.finishName[f]).not.toBe(en.finishName[f]);
      const sameInEs = new Set(l === "es" ? ["Venus"] : []); // «Venus» is spelt the same in Spanish
      for (const p of ["Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Sun"]) {
        expect(typeof c.planet[p], p).toBe("string");
        if (!sameInEs.has(p)) expect(c.planet[p], p).not.toBe(en.planet[p]);
      }
      for (const sName of ["Seeding", "Sprouting", "Fruiting", "Harvest"]) expect(c.season[sName], sName).not.toBe(en.season[sName]);
    });
  }
  it("en keeps the English words the code uses as defaults", () => {
    expect(en.planet.Sun).toBe("Sun");
    expect(en.yearFrom).toBe("Your year, from your birthday");
    expect(en.finish).toBe("Clock finish: {{name}}. Tap for next");
  });
});
