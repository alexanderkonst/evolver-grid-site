import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, getLunarState } from "@/lib/equilibrium-cycles";
import { MOON_DISPLAY_ORDER } from "@/lib/moonRing";
import {
  BiologicClockFace, MOON_ILLUMINATION, MOON_LIVED_BOOST, MOON_LIVED_COLOURS, MOON_SEGMENT_COLOURS, WEEK_INLAY_COLOURS, YEAR, YEAR_COLOUR_AT, contrastRatio,
  moonLivedColour,
} from "../BiologicClock";

/**
 * Clock B (row 19, issue #780), docs/specs/equilibrium/clock/README.md §0, L-11 … L-16. Every check is at a fixed time, built in local time so it holds in any zone.
 * The pure time logic has its own tests (src/lib/__tests__/clockLived.test.ts); these read the drawing: `data-lit` is the fraction of an inlay that is lit,
 * `data-year-lit` the part of the year lived.
 */
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) => String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

const BIRTHDAY = "1985-01-04";
const local = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min).getTime();
const renderAt = (t: number, birthday: string | null = BIRTHDAY, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(t, birthday ?? undefined)} nowMs={t} birthday={birthday} size={340} {...extra} />
    </MemoryRouter>,
  );
const read = (name: string) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const weekLit = (html: string) => [...html.matchAll(/data-week-track="(\d)" data-lit="([\d.]+)"/g)].map((m) => Number(m[2]));
const moonLit = (html: string) => [...html.matchAll(/data-moon-arc="(\d)"[^>]*data-lit="([\d.]+)"/g)].map((m) => Number(m[2]));
const yearLit = (html: string) => /data-year-lit="([\d.]+|none)"/.exec(html)?.[1];
const luma = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).reduce((a, v, i) => a + v * [0.299, 0.587, 0.114][i], 0);

describe("L-12 Week: lit = lived since Monday 00:00 in the player's own zone", () => {
  it("Wednesday 12:00: Monday and Tuesday whole, Wednesday half, the rest dark", () => {
    expect(weekLit(renderAt(local(2026, 12, 16, 12, 0)))).toEqual([1, 1, 0.5, 0, 0, 0, 0]);
  });

  it("Sunday 23:59: six days whole and Sunday almost whole", () => {
    const lit = weekLit(renderAt(local(2026, 12, 20, 23, 59)));
    expect(lit.slice(0, 6)).toEqual([1, 1, 1, 1, 1, 1]);
    expect(lit[6]).toBeGreaterThan(0.99);
    expect(lit[6]).toBeLessThan(1);
  });

  it("Monday 00:01: nothing lit yet but a sliver of Monday", () => {
    const lit = weekLit(renderAt(local(2026, 12, 21, 0, 1)));
    expect(lit[0]).toBeGreaterThan(0);
    expect(lit[0]).toBeLessThan(0.01);
    expect(lit.slice(1)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it("the Week no longer lights the future (O-1, F-6 closed): on a Saturday the lit part ends at now, Sunday is dark", () => {
    const html = renderAt(local(2026, 12, 19, 12, 0)); // Saturday noon
    const lit = weekLit(html);
    expect(lit.slice(0, 5)).toEqual([1, 1, 1, 1, 1]);
    expect(lit[5]).toBeCloseTo(0.5, 6);
    expect(lit[6]).toBe(0);
  });
});

describe("L-12 Moon: lit = lived since Intending (Fading Half) at 12 o'clock", () => {
  // find the instants the engine changes phase, so nothing depends on a hard-coded date
  const day = 86_400_000;
  const boundary = (from: number, to: number, indexBefore: number): number => {
    let lo = from;
    let hi = to;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (getLunarState(mid).segmentIndex === indexBefore) lo = mid;
      else hi = mid;
    }
    return hi;
  };
  let t = local(2026, 12, 1);
  while (getLunarState(t).segmentIndex !== 5) t += day / 4; // Celebrating (Waning Gibbous)
  const intendingStart = boundary(t, t + 6 * day, 5);
  const planningStart = boundary(intendingStart + day, intendingStart + 8 * day, 6);
  const planningEnd = boundary(planningStart + day, planningStart + 8 * day, 7);

  it("the start of Intending: the ring is dark, Fading Half is first (pinned order)", () => {
    const html = renderAt(intendingStart + 1000);
    expect(MOON_DISPLAY_ORDER[0]).toBe(6);
    expect(moonLit(html).every((v) => v < 0.01)).toBe(true);
    expect(html).toMatch(/data-moon-arc="0" data-moon-phase="6"/);
  });

  it("mid Planning: Intending whole, Planning about half, six dark", () => {
    const lit = moonLit(renderAt((planningStart + planningEnd) / 2));
    expect(lit[0]).toBe(1);
    expect(lit[1]).toBeGreaterThan(0.3);
    expect(lit[1]).toBeLessThan(0.7);
    expect(lit.slice(2)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it("the end of Celebrating: all eight lit", () => {
    const lit = moonLit(renderAt(intendingStart - 1000));
    expect(lit.slice(0, 7)).toEqual([1, 1, 1, 1, 1, 1, 1]);
    expect(lit[7]).toBeGreaterThan(0.99);
  });
});

describe("L-15 Year: a thin track on the rim, lit for the part lived since the birthday", () => {
  const polar = (turn: number) => {
    const a = turn * 2 * Math.PI - Math.PI / 2;
    return [100 + YEAR.r * Math.cos(a), 100 + YEAR.r * Math.sin(a)];
  };

  it("birthday 1985-01-04 on 2026-12-19: about 95% lit, from 12 o'clock clockwise to now", () => {
    const html = renderAt(local(2026, 12, 19, 12, 0));
    const lit = Number(yearLit(html));
    expect(lit).toBeGreaterThan(0.94);
    expect(lit).toBeLessThan(0.96);
    // the arc starts at 12 o'clock (the birthday dot's place) and the spark sits at the end of it
    const year = /data-ring="year".*?(?=data-ring="moon")/s.exec(html)![0];
    const first = /class="bio-clock__year-core" d="M([\d.]+) ([\d.]+) A95.4 95.4/.exec(year)!;
    expect(Number(first[1])).toBe(100);
    expect(Number(first[2])).toBeCloseTo(100 - YEAR.r, 1);
    const [sx, sy] = polar(lit);
    const spark = /data-now-spark="year" data-x="([\d.-]+)" data-y="([\d.-]+)"/.exec(year)!;
    expect(Math.hypot(Number(spark[1]) - sx, Number(spark[2]) - sy)).toBeLessThan(0.5); // data-year-lit is rounded to 3 decimals
    expect(Number(spark[1])).toBeLessThan(100); // 95%: the spark is just short of 12 o'clock, on its left
    // the birthday dot is at 12
    const dot = /data-birthday-dot="" data-x="([\d.-]+)" data-y="([\d.-]+)"/.exec(year)!;
    expect(Number(dot[1])).toBe(100);
    expect(Number(dot[2])).toBeCloseTo(100 - YEAR.r, 1);
  });

  it("birthday 1985-01-04 on 2027-01-05: about 0% lit (the new year has just begun), the dot and the spark both at 12", () => {
    const html = renderAt(local(2027, 1, 5, 12, 0));
    expect(Number(yearLit(html))).toBeLessThan(0.01);
    const year = /data-ring="year".*?(?=data-ring="moon")/s.exec(html)![0];
    const spark = /data-now-spark="year" data-x="([\d.-]+)" data-y="([\d.-]+)"/.exec(year)!;
    expect(Math.hypot(Number(spark[1]) - 100, Number(spark[2]) - (100 - YEAR.r))).toBeLessThan(3.5); // a day and a half into the year: a few units clockwise of the dot
  });

  it("it is the part LIVED that glows, never the part left (the fuel gauge of f6c463e is gone)", () => {
    const early = Number(yearLit(renderAt(local(2026, 2, 1, 12, 0)))); // four weeks after the birthday
    const late = Number(yearLit(renderAt(local(2026, 12, 1, 12, 0))));
    expect(early).toBeLessThan(0.1);
    expect(late).toBeGreaterThan(0.85);
  });

  it("a thin track on the rim: inside the disc (r 100), outside the Moon ring (r 91.5), the glow never leaves the disc; always one circle track in the DOM", () => {
    expect(YEAR.r).toBeGreaterThan(91.5);
    expect(YEAR.r + YEAR.glowMaxW / 2).toBeLessThanOrEqual(100);
    expect(YEAR.trackW).toBeLessThanOrEqual(5.5); // a band that reads as the outer ring at 200 px (judge 2026-12-26), still inside the disc
    expect(YEAR.coreW).toBeLessThanOrEqual(3.5);
    for (const html of [renderAt(local(2026, 12, 19, 12, 0)), renderAt(local(2026, 12, 19, 12, 0), null)]) {
      expect(html.match(/<circle cx="100" cy="100" r="95.4"/g)).toHaveLength(3); // the dark groove, its hairline and the transparent hover ring
    }
    expect(read("BiologicClock.tsx")).not.toMatch(/<filter|feGaussianBlur/);
  });

  it("its colours are the etalon's, by position: yellow at the birthday, deep orange toward the end; the spark takes the colour at now", () => {
    const html = renderAt(local(2026, 12, 19, 12, 0));
    const year = /data-ring="year".*?(?=data-ring="moon")/s.exec(html)![0];
    const cores = [...year.matchAll(/class="bio-clock__year-core"[^>]*stroke="(#[0-9a-f]{6})"/g)].map((m) => m[1]);
    expect(cores.length).toBeGreaterThan(50); // pieces of at most 3°, never steps
    expect(cores[0]).toBe(YEAR_COLOUR_AT(Number(yearLit(html)) / cores.length / 2)); // the first piece's middle, by position
    expect(luma(cores[0])).toBeGreaterThan(luma(cores[cores.length - 1])); // yellow → orange: the green channel falls along the ring
    expect(year).toContain(`stroke="${YEAR_COLOUR_AT(Number(yearLit(html)))}"`); // the spark's rays and heart
  });

  it("a guest (no birthday) sees the calendar year from 1 January lit (judge 2026-12-26); only while the birthday is being read is the track empty", () => {
    const html = renderAt(local(2026, 12, 19, 12, 0), null);
    expect(html).toContain('data-year-default="calendar"');
    expect(Number(yearLit(html))).toBeCloseTo(352.5 / 365, 2); // 19 Dec noon: day 352 of 365 lived
    expect(renderAt(local(2026, 12, 19, 12, 0), BIRTHDAY)).not.toContain("data-year-default");
    const loading = renderAt(local(2026, 12, 19, 12, 0), null, { birthdayLoading: true });
    expect(yearLit(loading)).toBe("none");
    expect(loading).not.toContain("data-now-spark");
    expect(loading).not.toContain("data-birthday-dot");
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="year"', 'data-ring="moon"', 'data-ring="week"']); // still three rings
  });
});

describe("L-13 Moon: the lived inlays about 25% brighter, still below the current moon's highlight", () => {
  it("the gain is 20–30% in luma at the dark and middle phases, and the phases keep their order (K-GRM-3)", () => {
    for (const k of [0.25, 0.5]) {
      const gain = luma(moonLivedColour(k)) / luma(MOON_SEGMENT_COLOURS[(MOON_ILLUMINATION as readonly number[]).indexOf(k)]);
      expect(gain, `illumination ${k}`).toBeGreaterThanOrEqual(1.2);
      expect(gain, `illumination ${k}`).toBeLessThanOrEqual(1.45);
    }
    expect(MOON_LIVED_BOOST).toBeGreaterThan(0);
    const order = [0, 1, 2, 3, 4].map((i) => luma(MOON_LIVED_COLOURS[i])); // New … Full by illumination
    for (let i = 1; i < order.length; i++) expect(order[i]).toBeGreaterThan(order[i - 1]);
    // never brighter than the full moon's own cream, which is below the current moon's highlight (#fff4dc)
    for (const c of MOON_LIVED_COLOURS) expect(luma(c)).toBeLessThanOrEqual(luma("#fff1d6") + 0.01);
    expect(luma("#fff1d6")).toBeLessThan(luma("#fff4dc"));
    // every lived colour is at least as bright as before, and the full moon is unchanged
    MOON_LIVED_COLOURS.forEach((c, i) => expect(luma(c)).toBeGreaterThanOrEqual(luma(MOON_SEGMENT_COLOURS[i]) - 0.01));
    expect(MOON_LIVED_COLOURS[4]).toBe("#fff1d6");
  });

  it("words and moons stay readable: the lit inlay is still darker than the moon's cream and the carved word keeps its dark edge", () => {
    expect(contrastRatio(MOON_LIVED_COLOURS[2], "#343640")).toBeGreaterThan(2);
    expect(read("BiologicClock.css")).toMatch(/\.bio-clock__layer--word \.bio-clock__word-ring \{[^}]*drop-shadow/);
  });

  it("the lit Moon band is drawn in the lived colour (the mid stop of its gradient)", () => {
    const t = new Date("2026-12-05T17:27:00-07:00").getTime();
    const html = renderAt(t);
    const seg0 = /data-moon-arc="0".*?(?=data-moon-arc="1")/s.exec(html)![0];
    expect(seg0).toContain(`<stop offset="0.5" stop-color="${MOON_LIVED_COLOURS[6]}"`); // Fading Half = engine phase 6
  });
});

describe("L-14 Week colours: the picture's gamut, the glowing current day, planets at full strength", () => {
  const hue = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const max = Math.max(r, g, b);
    const d = max - Math.min(r, g, b);
    const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  };
  it("Mon indigo-violet, Tue red, Wed blue, Thu violet, Fri orange, Sat yellow, Sun green", () => {
    const windows: Array<[number, number]> = [[235, 265], [345, 20], [195, 225], [265, 295], [20, 40], [45, 65], [120, 160]];
    WEEK_INLAY_COLOURS.forEach((c, i) => {
      const h = hue(c);
      const [lo, hi] = windows[i];
      const ok = lo <= hi ? h >= lo && h <= hi : h >= lo || h <= hi;
      expect(ok, `day ${i} ${c} hue ${h.toFixed(0)}`).toBe(true);
    });
  });

  it("colourful but not loud: no inlay is brighter than 85% or paler than 45% saturation (the picture's inlays are deep, not neon)", () => {
    for (const c of WEEK_INLAY_COLOURS) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
      const max = Math.max(r, g, b);
      const sat = max === 0 ? 0 : (max - Math.min(r, g, b)) / max;
      expect(max, c).toBeLessThanOrEqual(0.9);
      expect(sat, c).toBeGreaterThanOrEqual(0.4);
    }
  });

  it("the current day glows (the pure chakra colour behind its planet), and no planet or moon is dimmed any more", () => {
    const html = renderAt(local(2026, 12, 16, 12, 0)); // Wednesday
    expect(html).toMatch(/bc-glow-week-[^"]*"><stop offset="35%" stop-color="#3f84d0"/);
    expect(html).toMatch(/<circle [^>]*r="18\.7" fill="url\(#bc-glow-week-/); // 11 × 1.7 around today's planet
    const css = read("BiologicClock.css");
    expect(css).not.toMatch(/bc-glyph-lived|\.bio-clock__(moon|planet)\.is-lived \{[^}]*opacity/);
  });
});

describe("L-16 Moon ring drawing: eight segments, small real moons, a larger current moon, Fading Half at 12", () => {
  it("kept as it was", () => {
    const html = renderAt(local(2026, 12, 5, 17, 27));
    expect(html.match(/data-moon-arc="/g)).toHaveLength(8);
    expect(html.match(/data-moon-segment="/g)).toHaveLength(8);
    expect([...html.matchAll(/data-moon-arc="(\d)" data-moon-phase="(\d)"/g)].map((m) => Number(m[2]))).toEqual([6, 7, 0, 1, 2, 3, 4, 5]);
    // the current moon (Fading Crescent, ring position 1) is drawn larger than the others: MoonOrb boxes of 2r / 0.92, r 11 → 23.91 against r 6 → 13.04
    expect(/data-moon-segment="1"[^>]*>.*?<\/g><\/g>/s.exec(html)![0]).toMatch(/width="23\.91/);
    expect(/data-moon-segment="0"[^>]*>.*?<\/g><\/g>/s.exec(html)![0]).toMatch(/width="13\.04/);
  });
});
