import { phaseVerbByIndex } from "@/lib/phaseVerbs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, getLunarState, MOON_PHASES, phaseWord } from "@/lib/equilibrium-cycles";
import { BiologicClockFace } from "@/components/game/BiologicClock";
import CycleEnergyBar from "@/modules/equilibrium/components/CycleEnergyBar";
import MoonOrb, { getLitRegionPath, getLitRegionPathAt } from "@/modules/equilibrium/components/MoonOrb";
import { LUNAR_SEGMENTS, lunarDisplayIndex } from "@/modules/equilibrium/cycleSegments";
import { semanticPositionFromLunarIndex, PHASE_PLAN } from "@/modules/equilibrium/phasePlan";
import { getVillageSky } from "@/lib/villageSky";
import { moonDialNow } from "@/lib/moonDial";
import { cycleToday } from "@/lib/instrument/waterFace";
import { MOON_PHASE_DISPLAY_EN, moonPhaseName } from "@/lib/moonPhaseNames";
import { MOON_DISPLAY_ORDER, elongationFromProgress, litFraction, moonAstronomicalIndex, moonDisplayPosition, moonDisplayTurn, moonSegmentLight } from "@/lib/moonRing";

// English fallbacks, as in the clock's own tests.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

/**
 * Issue #653: the Moon is ONE moon. Every surface that shows tonight's phase takes it from `getLunarState(now)`
 * (starts-at-principal model, 45° windows), so on any instant they all say the same thing.
 */
const INSTANTS: Array<{ iso: string; label: string; phase: number }> = [
  { iso: "2026-12-04T22:30:00Z", label: "waning crescent, 15% lit (Fading Half window)", phase: 6 },
  { iso: "2026-11-24T20:00:00Z", label: "full moon", phase: 4 },
  { iso: "2026-12-09T12:00:00Z", label: "new moon", phase: 0 },
];

const clock = (ms: number, cachedAt = ms) =>
  renderToStaticMarkup(
    <MemoryRouter>
      {/* the cycles may be a stale snapshot: the dial must still read the moon from `nowMs` */}
      <BiologicClockFace cycles={getAllCyclesV2(cachedAt)} nowMs={ms} birthday={null} />
    </MemoryRouter>,
  );

describe("the display order is the Equilibrium instrument's", () => {
  it("phase 1 is Fading Half · Intending (the Last Quarter) and Celebrating comes last", () => {
    expect(MOON_DISPLAY_ORDER).toEqual([6, 7, 0, 1, 2, 3, 4, 5]);
    expect(MOON_DISPLAY_ORDER).toEqual(PHASE_PLAN.map((p) => p.astronomicalIndex));
    expect(MOON_DISPLAY_ORDER.map((i) => MOON_PHASE_DISPLAY_EN[i])).toEqual([
      "Fading Half", "Fading Crescent", "New Moon", "Growing Crescent", "Growing Half", "Almost Full", "Full Moon", "Past Full",
    ]);
    expect(MOON_DISPLAY_ORDER.map((i) => phaseWord(MOON_PHASES[i].energy))).toEqual([
      "Intending", "Planning", "Clearing", "Resourcing", "Clarifying", "Prepping", "Harvesting", "Celebrating",
    ]);
    // the engine array order is untouched
    expect(MOON_PHASES.map((p) => p.name)[0]).toBe("New Moon");
  });

  it("the clock ring, the Equilibrium bar and the village dial share it, and the maps invert", () => {
    expect(LUNAR_SEGMENTS.map((s) => s.moonPhaseIndex)).toEqual([...MOON_DISPLAY_ORDER]);
    for (let i = 0; i < 8; i++) {
      expect(moonAstronomicalIndex(moonDisplayPosition(i))).toBe(i);
      expect(lunarDisplayIndex(i)).toBe(moonDisplayPosition(i));
      expect(moonDisplayPosition(i) + 1).toBe(semanticPositionFromLunarIndex(i)); // the dial's 1–8
    }
    // the phase 1 window opens at 270° of elongation: that instant is 12 o'clock on the ring
    expect(moonDisplayTurn(270 / 360)).toBeCloseTo(0, 10);
    expect(moonDisplayTurn(315 / 360)).toBeCloseTo(1 / 8, 10);
    expect(moonDisplayTurn(269.9 / 360)).toBeGreaterThan(0.99);
  });
});

describe("only what has passed is lit on the Moon ring (issue #656)", () => {
  it("lit from 12 o'clock up to now, the current segment lit up to now, everything ahead thin", () => {
    expect(moonSegmentLight(0, 1)).toBe("lit");
    expect(moonSegmentLight(1, 1)).toBe("now");
    expect([2, 3, 4, 5, 6, 7].map((i) => moonSegmentLight(i, 1))).toEqual(Array(6).fill("thin"));
    // at the start of the cycle nothing has passed: the first segment is the current one, the other seven are thin
    expect(Array.from({ length: 8 }, (_, i) => moonSegmentLight(i, 0))).toEqual(["now", ...Array(7).fill("thin")]);
    // at the end, seven are lit and the last is the current one
    expect(Array.from({ length: 8 }, (_, i) => moonSegmentLight(i, 7))).toEqual([...Array(7).fill("lit"), "now"]);
  });

  it("2026-12-05 is Fading Crescent (ring position 1): Fading Half fully lit, Fading Crescent lit up to now, six thin", () => {
    const lunar = getLunarState(Date.parse("2026-12-05T12:00:00Z"));
    expect(MOON_PHASE_DISPLAY_EN[lunar.segmentIndex]).toBe("Fading Crescent");
    const pos = moonDisplayPosition(lunar.segmentIndex);
    expect(pos).toBe(1);
    const lights = Array.from({ length: 8 }, (_, i) => moonSegmentLight(i, pos));
    expect(lights.filter((l) => l === "lit")).toHaveLength(1);
    expect(lights.filter((l) => l === "now")).toHaveLength(1);
    expect(lights.filter((l) => l === "thin")).toHaveLength(6);
    const html = clock(Date.parse("2026-12-05T12:00:00Z"));
    expect([...html.matchAll(/data-moon-light="(\w+)"/g)].map((m) => m[1])).toEqual(lights);
  });
});

describe.each(INSTANTS)("every surface agrees at $iso ($label)", ({ iso, phase }) => {
  const ms = Date.parse(iso);
  const lunar = getLunarState(ms);
  const elongation = elongationFromProgress(lunar.progress);

  it("the engine call is the phase we expect", () => {
    expect(lunar.segmentIndex).toBe(phase);
  });

  it("the clock: centre words, lit ring position, current moon picture", () => {
    const html = clock(ms);
    const pos = (phase + 2) % 8;
    expect(html).toContain(`data-moon="${phase}"`);
    expect(html).toContain(`data-moon-pos="${pos}"`);
    expect(html).toMatch(new RegExp(`data-moon-segment="${pos}" data-moon-phase="${phase}" class="bio-clock__moon is-now"`));
    expect(html.match(/bio-clock__moon is-now/g)).toHaveLength(1);
    const texts = [...html.matchAll(/<text[^>]*bio-clock__word[^>]*>(.*?)<\/text>/g)].map((m) => m[1].replace(/<tspan[^>]*>.*?<\/tspan>/g, "").trim());
    expect(texts[0]).toBe(moonPhaseName(phase));
    expect(texts[1]).toBe(phaseWord(MOON_PHASES[phase].energy)); // the word is the engine's, not a stale override
    expect(html).toContain(`aria-label="${moonPhaseName(phase)}, ${phaseWord(MOON_PHASES[phase].energy)}, ${phaseVerbByIndex(phase)}`);
  });

  it("the clock reads the moon from nowMs even when the cycles it was handed are a stale snapshot", () => {
    // the week and the year follow the cycles they were given (3 days older); the MOON must not
    const moonPart = (html: string) => [
      /data-ring="moon".*?(?=data-ring="week")/s.exec(html)![0],
      /data-moon-segment="0".*?(?=data-week-segment="0")/s.exec(html)![0],
      /data-moon="\d" data-moon-pos="\d"/.exec(html)![0],
      ...[...html.matchAll(/<text[^>]*(?:moon-name|moon-word)[^>]*>(.*?)<\/text>/g)].map((m) => m[1]),
    ];
    expect(moonPart(clock(ms, ms - 3 * 86_400_000))).toEqual(moonPart(clock(ms)));
  });

  it("the clock's current moon is drawn from the true elongation", () => {
    const html = clock(ms);
    const now = new RegExp(`data-moon-segment="${(phase + 2) % 8}"[^>]*>.*?</g></g>`, "s").exec(html)![0];
    const size = 22 / 0.92;
    const expected = renderToStaticMarkup(<MoonOrb phaseIndex={phase} elongationDeg={elongation} size={size} />);
    const rx = (markup: string) => [...markup.matchAll(/A ([\d.e-]+) [\d.]+ 0 0 [01] /g)].map((m) => Number(m[1]));
    // same terminator ellipse as the elongation picture (the ids differ per render, so compare the geometry)
    const [terminator] = rx(expected).slice(-1);
    expect(rx(now).slice(-1)[0]).toBeCloseTo(terminator, 6);
  });

  it("the Equilibrium page bar: same current phase, same position, same first orb", () => {
    const html = renderToStaticMarkup(
      <CycleEnergyBar
        segments={LUNAR_SEGMENTS}
        currentIndex={lunarDisplayIndex(lunar.segmentIndex)}
        progress={lunar.progress}
        currentMoonElongationDeg={elongation}
        prevLabel={lunar.prevLabel}
        currentLabel={lunar.currentLabel}
        nextLabel={lunar.nextLabel}
      />,
    );
    const labels = [...html.matchAll(/role="img" aria-label="([^"]*)"/g)].map((m) => m[1]);
    expect(labels).toHaveLength(8);
    expect(labels[0]).toBe(phase === 6 ? "Fading Half — current" : "Fading Half");
    expect(labels[7].startsWith("Past Full")).toBe(true);
    expect(labels.filter((l) => l.endsWith("— current"))).toEqual([`${moonPhaseName(phase)} — current`]);
    expect(labels.indexOf(`${moonPhaseName(phase)} — current`)).toBe((phase + 2) % 8);
  });

  it("the village sky, the moon dial, the water face and the clock's own illumination", () => {
    const sky = getVillageSky(ms);
    expect(sky.cycle).toBeCloseTo(lunar.progress, 12);
    expect(sky.illumination).toBeCloseTo(litFraction(elongation), 9);
    expect(sky.phase).toBe(({ 0: "new", 4: "full", 6: "waning" } as Record<number, string>)[phase]);
    const dial = moonDialNow(ms);
    expect(dial.position).toBe(semanticPositionFromLunarIndex(phase));
    expect(dial.sector.moonName).toBe(MOON_PHASES[phase].name);
    expect(cycleToday(ms).segmentIndex).toBe(phase);
    expect(cycleToday(ms).cycle).toBeCloseTo(lunar.progress, 12);
  });
});

describe("the picture of the current moon is the sky's, not the phase's icon (2026-12-04, waning crescent)", () => {
  const ms = Date.parse("2026-12-04T22:30:00Z");
  const lunar = getLunarState(ms);
  const e = elongationFromProgress(lunar.progress);

  it("the Fading Half window holds a thin waning crescent, lit on the left, not a half", () => {
    expect(lunar.segmentIndex).toBe(6);
    expect(e).toBeGreaterThan(270);
    expect(e).toBeLessThan(360);
    const lit = litFraction(e);
    expect(lit).toBeGreaterThan(0.1);
    expect(lit).toBeLessThan(0.25);
    const path = getLitRegionPathAt(e, 10, 50, 50);
    expect(path).not.toBe(getLitRegionPath(6, 10, 50, 50)); // the half
    // waning: the outer arc is on the left (sweep 0) and the terminator is a crescent's (sweep 1), narrower than the disc
    expect(path).toMatch(/^M 50 40 A 10 10 0 0 0 50 60 A ([\d.]+) 10 0 0 1 50 40 Z$/);
    const rx = Number(/A ([\d.]+) 10 0 0 1/.exec(path)![1]);
    expect(rx).toBeCloseTo(10 * Math.abs(Math.cos((e * Math.PI) / 180)), 6);
    expect(rx).toBeGreaterThan(0);
    expect(rx).toBeLessThan(10);
  });

  it("through the window the picture shrinks from a half at 270° to a thin crescent near 315°", () => {
    const area = (deg: number) => litFraction(deg);
    expect(area(270)).toBeCloseTo(0.5, 6);
    expect(area(285)).toBeLessThan(area(270));
    expect(area(300)).toBeLessThan(area(285));
    expect(area(314)).toBeLessThan(0.16);
    // at the window's start the path is the old half-moon path
    expect(getLitRegionPathAt(270, 10, 50, 50)).toBe(getLitRegionPath(6, 10, 50, 50));
  });

  it("every 45° step is the old icon, exactly", () => {
    for (let i = 0; i < 8; i++) {
      const expected = i === 0 ? "" : getLitRegionPath(i, 10, 50, 50);
      expect(getLitRegionPathAt(i * 45, 10, 50, 50)).toBe(expected);
    }
    expect(getLitRegionPath(4, 10, 50, 50)).toMatch(/^M 50 40 A 10 10 0 1 1 50 60/); // full: the whole disc
  });
});
