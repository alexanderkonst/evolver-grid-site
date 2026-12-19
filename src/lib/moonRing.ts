import { PHASE_PLAN } from "@/modules/equilibrium/phasePlan";

/**
 * The order the moon is SHOWN in (issue #653).
 *
 * The engine keeps its astronomical order (`MOON_PHASES`: New Moon = index 0) and every value comes from ONE call,
 * `getLunarState(now)`. Only the display order is rotated: the Equilibrium cycle starts after Celebrating, at the Last
 * Quarter. Phase 1 is Fading Half · Intending (`PHASE_PLAN[0]`), then Fading Crescent · Planning, New Moon · Clearing,
 * Growing Crescent · Resourcing, Growing Half · Clarifying, Almost Full · Prepping, Full Moon · Harvesting and
 * Past Full · Celebrating last. The Moon ring of the clock, the bar on the Equilibrium page and the village moon dial all
 * read this one order, taken from `PHASE_PLAN` so it cannot drift from the instrument.
 */

/** Astronomical index (New Moon = 0) of the phase shown first: the Last Quarter, 6. */
export const MOON_DISPLAY_START: number = PHASE_PLAN[0].astronomicalIndex;

/** The astronomical index at each display position (0 = phase 1 … 7 = phase 8): `[6, 7, 0, 1, 2, 3, 4, 5]`. */
export const MOON_DISPLAY_ORDER: readonly number[] = PHASE_PLAN.map((p) => p.astronomicalIndex);

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Display position (0 = phase 1, at 12 o'clock) of an astronomical phase index. */
export const moonDisplayPosition = (astronomicalIndex: number): number => mod(astronomicalIndex - MOON_DISPLAY_START, 8);

/** Astronomical phase index at a display position. */
export const moonAstronomicalIndex = (displayPosition: number): number => mod(displayPosition + MOON_DISPLAY_START, 8);

/**
 * Where the moon is on the ring, in turns from 12 o'clock, from the engine's `progress` (= elongation / 360, 0 at the
 * New Moon). Phase 1 starts at 270° of elongation, so it sits at 0.
 */
export const moonDisplayTurn = (progress: number): number => mod(progress - MOON_DISPLAY_START / 8, 1);

/**
 * How a Moon ring segment is lit (issue #656): only what has PASSED is lit. The lit band runs from 12 o'clock (phase 1, Fading Half)
 * up to now: every segment before the current one is `lit`, the current one is `now` (lit up to now, the thin lived line after it),
 * everything ahead is `thin`. The Week ring keeps its own grammar; this is the Moon ring only.
 */
export type MoonSegmentLight = "lit" | "now" | "thin";
export const moonSegmentLight = (position: number, nowPosition: number): MoonSegmentLight =>
  position === nowPosition ? "now" : position < nowPosition ? "lit" : "thin";

/** The true Sun–Moon elongation in degrees [0, 360), from the engine's `progress`. */
export const elongationFromProgress = (progress: number): number => mod(progress * 360, 360);

/** How much of the disc the Sun lights at this elongation, 0 (new) … 1 (full): the sky's, (1 − cos e) / 2. */
export const litFraction = (elongationDeg: number): number => (1 - Math.cos((elongationDeg * Math.PI) / 180)) / 2;
