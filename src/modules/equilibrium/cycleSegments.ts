/**
 * Helpers mapping cycle state → CycleEnergyBar segments.
 *
 * Each cycle (solar / zodiac / lunar / day-of-week) defines its own:
 *   • per-segment icon (emoji / symbol)
 *   • per-segment identity color (used for the current-orb glow)
 *   • landmark flags (cycle anchors that stay subtly lit)
 *
 * Identity colors are inferred from natural-world associations + v1.6 ring
 * palette. Final color tuning may shift in Phase 4 polish if Sasha calls it.
 */

import {
  MOON_PHASES,
  PLANETARY_DAYS,
  ZODIAC_SIGNS,
} from "@/lib/equilibrium-cycles";
import { MOON_PHASE_DISPLAY_EN } from "@/lib/moonPhaseNames";
import { MOON_DISPLAY_ORDER, moonDisplayPosition } from "@/lib/moonRing";
import type { CycleSegmentSpec } from "./components/CycleEnergyBar";

// ─── LUNAR (8 phases) ─────────────────────────────────────────

const LUNAR_ACCENT = "#a080c0"; // Lunar Violet (v1.6 palette)
const LUNAR_LANDMARK_PHASES = new Set(["New Moon", "Full Moon"]);

/**
 * The bar's visual order is the Equilibrium instrument's order (issue #653): the cycle starts after Celebrating, at the
 * LAST QUARTER. Phase 1 is Fading Half · Intending, then Fading Crescent · Planning, New Moon · Clearing, Growing
 * Crescent · Resourcing, Growing Half · Clarifying, Almost Full · Prepping, Full Moon · Harvesting, and Past Full ·
 * Celebrating LAST. (Round 2 of 2026-05-18 started the bar at Waning Gibbous, Celebrating; Sasha moved Celebrating to the
 * end on 2026-12-04, so the bar, the clock's Moon ring and the village moon dial all begin where the cycle begins.)
 *
 * Visual sequence (left → right):
 *   0: Last Quarter      (Fading Half · phase 1, the opening of Will)
 *   1: Waning Crescent
 *   2: New Moon
 *   3: Waxing Crescent
 *   4: First Quarter
 *   5: Waxing Gibbous
 *   6: Full Moon
 *   7: Waning Gibbous    (Celebrating, closure; loops back to the Last Quarter)
 *
 * Internally MOON_PHASES stays astronomically ordered (New Moon = 0) because cycle math uses `days from New Moon` as the
 * origin. The rotation is purely visual and lives in ONE place, `src/lib/moonRing.ts`, which reads `PHASE_PLAN`.
 *
 * Closed form: `displayIdx = (astronomicalIdx + 2) % 8`
 */
const LUNAR_DISPLAY_TO_ASTRONOMICAL = MOON_DISPLAY_ORDER;

/**
 * Per-position liquid-glass gradient (Sasha 2026-05-18 design brief).
 *
 * The 8 phases progress through a natural prism-refraction rainbow —
 * how light actually refracts in real life. Each gradient pair takes
 * the orb's surrounding liquid-glass and lights it with that band of
 * the spectrum, so the user reads cycle position by glance: where in
 * the rainbow am I?
 *
 * Index is DISPLAY position (0 = Last Quarter, Fading Half, ... 7 = Waning Gibbous, Past Full).
 *
 * Brief verbatim:
 *   1: dark ruby/terracotta → red
 *   2: red → orange
 *   3: orange → yellow
 *   4: yellow → green
 *   5: green → blue
 *   6: blue → purple
 *   7: purple → soft pink
 *   8: completing the loop (pink → ruby)
 */
const LUNAR_LIT_GRADIENTS: { from: string; to: string }[] = [
  { from: "#b91c4a", to: "#dc2626" }, // ruby → red
  { from: "#dc2626", to: "#ea580c" }, // red → orange
  { from: "#ea580c", to: "#facc15" }, // orange → yellow
  { from: "#facc15", to: "#4ade80" }, // yellow → green
  { from: "#4ade80", to: "#3b82f6" }, // green → blue
  { from: "#3b82f6", to: "#a855f7" }, // blue → purple
  { from: "#a855f7", to: "#ec4899" }, // purple → pink
  { from: "#ec4899", to: "#b91c4a" }, // pink → ruby (loop close)
];

export const LUNAR_SEGMENTS: CycleSegmentSpec[] = LUNAR_DISPLAY_TO_ASTRONOMICAL.map(
  (i, displayIdx) => {
    const phase = MOON_PHASES[i];
    return {
      icon: phase.symbol, // emoji fallback (won't be used while MoonOrb is wired)
      label: MOON_PHASE_DISPLAY_EN[i], // neutral display name (CycleEnergyBar translates it by `moonPhaseIndex`)
      identityColor: LUNAR_ACCENT,
      litGradient: LUNAR_LIT_GRADIENTS[displayIdx],
      // Astronomical phase index — drives MoonOrb's phase-correct
      // illumination (Sasha 2026-05-18: replaces emoji with real
      // photographic moon).
      moonPhaseIndex: i,
      isLandmark: LUNAR_LANDMARK_PHASES.has(phase.name),
    };
  },
);

/**
 * Convert a `getLunarState().segmentIndex` (astronomical, New Moon = 0)
 * into the display index used by LUNAR_SEGMENTS (Last Quarter, Fading Half = 0).
 */
export function lunarDisplayIndex(astronomicalIdx: number): number {
  return moonDisplayPosition(astronomicalIdx);
}

// ─── DAY-OF-WEEK (7 planets) ──────────────────────────────────

const PLANET_COLORS: Record<string, string> = {
  Moon: "#a080c0", // silver-violet
  Mars: "#dc2626", // red
  Mercury: "#64748b", // slate
  Jupiter: "#f59e0b", // gold-banded
  Venus: "#f0b890", // peach
  Saturn: "#475569", // ringed blue-gray
  Sun: "#ea580c", // fiery gold
};

/**
 * Day-of-week orbs (Monday-first per Sasha 2026-05-19). Each orb gets
 * a 3-letter caption (Mon/Tue/.../Sun) shown UNDER the planet emoji —
 * "the day name is needed for grok-ability, even with planet emojis."
 *
 * PLANETARY_DAYS is now Monday-first, so iterating it in order yields
 * the correct visual sequence Mon→Sun.
 */
const SHORT_DAY_NAMES: Record<string, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

export const DAY_OF_WEEK_SEGMENTS: CycleSegmentSpec[] = PLANETARY_DAYS.map(
  (d) => ({
    icon: d.emoji,
    label: `${d.name} — ${d.planet}`,
    identityColor: PLANET_COLORS[d.planet] ?? "#94a3b8",
    caption: SHORT_DAY_NAMES[d.name] ?? d.name.slice(0, 3),
  }),
);

// ─── SOLAR (8 segments, season-anchored) ──────────────────────

// Locked in cycles.ts as SOLAR_SEGMENTS string array. Mapped here to icons +
// colors. Visual mock for solar is queued from Sasha — these defaults stand
// until the mock arrives.
const SEASON_ICONS: Record<string, string> = {
  "Early Winter": "❄️",
  "Late Winter": "🌨️",
  "Early Spring": "🌱",
  "Late Spring": "🌸",
  "Early Summer": "☀️",
  "Late Summer": "🌻",
  "Early Autumn": "🍂",
  "Late Autumn": "🍁",
};

const SEASON_COLORS: Record<string, string> = {
  "Early Winter": "#64748b",
  "Late Winter": "#94a3b8",
  "Early Spring": "#84cc16",
  "Late Spring": "#22c55e",
  "Early Summer": "#f59e0b",
  "Late Summer": "#ea580c",
  "Early Autumn": "#c2410c",
  "Late Autumn": "#7c2d12",
};

const SOLAR_LABELS = [
  "Early Winter",
  "Late Winter",
  "Early Spring",
  "Late Spring",
  "Early Summer",
  "Late Summer",
  "Early Autumn",
  "Late Autumn",
] as const;

export const SOLAR_SEGMENTS: CycleSegmentSpec[] = SOLAR_LABELS.map((label) => ({
  icon: SEASON_ICONS[label],
  label,
  identityColor: SEASON_COLORS[label],
}));

// ─── ZODIAC (12 signs) ────────────────────────────────────────

const ELEMENT_COLORS: Record<string, string> = {
  Fire: "#ea580c",
  Earth: "#84cc16",
  Air: "#0ea5e9",
  Water: "#3b82f6",
};

export const ZODIAC_SEGMENTS: CycleSegmentSpec[] = ZODIAC_SIGNS.map((s) => ({
  icon: s.symbol,
  // Accessible label keeps name for screen readers; pill stack shows energy.
  label: `${s.sign} — ${s.energy}`,
  identityColor: ELEMENT_COLORS[s.element],
}));
