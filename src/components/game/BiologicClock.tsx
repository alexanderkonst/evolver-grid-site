import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import {
  MOON_PHASES,
  PLANETARY_DAYS,
  SOLAR_HOLONIC,
  SOLAR_HOLONIC_ORDER,
  getAllCyclesV2,
  getLunarState,
  phaseWord,
  type AllCyclesV2,
} from "@/lib/equilibrium-cycles";
import { elongationFromProgress, moonAstronomicalIndex, moonDisplayPosition, moonDisplayTurn, moonSegmentLight } from "@/lib/moonRing";
import { useEquilibriumV2 } from "@/modules/equilibrium/hooks/useEquilibriumV2";
import { moonPhaseName } from "@/lib/moonPhaseNames";
import { inlayLit, weekLivedTurn, yearLivedTurn } from "@/lib/clockLived";
import MoonOrb from "@/modules/equilibrium/components/MoonOrb";
import BirthdayPrompt from "@/modules/equilibrium/components/BirthdayPrompt";
import "./BiologicClock.css";

/**
 * BiologicClock v12, Clock B (row 19, issue #780; docs/specs/equilibrium/clock/README.md §0, L-11 … L-16): exactly THREE cycles, one zero at 12 o'clock,
 * all clockwise: the Year (outer, a thin track on the rim, from the player's birthday), the Moon (8 inlays, from Intending) and the Week (7 inlays, from
 * Monday 00:00 in the player's own zone). No Day ring, no view toggle, no Year and Day labels. In ALL THREE the lit part is what has PASSED (the whole past
 * inlays, the current one for the fraction lived, the future dark; `src/lib/clockLived.ts`). The lived Moon is about 25% brighter than the picture's
 * (L-13). Everything the older notes below say about views 1 / 2 / 3, the Day ring, the plasma rings, the Year fuel gauge and the Week lighting
 * the future is history: §0 closed it.
 *
 * BiologicClock v11 (issue #653): ONE moon. Every moon on the dial (centre words, the lit ring segment, the moon picture) is read from a single
 * `getLunarState(nowMs)` inside the face, never from a cached snapshot. The Moon ring is turned to the Equilibrium instrument's order: phase 1,
 * Fading Half · Intending (the Last Quarter), sits at 12 o'clock and the rest follow clockwise, Past Full · Celebrating last (`src/lib/moonRing.ts`);
 * the engine array order (New Moon = 0) is untouched, `data-moon-arc` / `data-moon-segment` are DISPLAY positions and `data-moon-phase` the engine
 * index. The picture of the current moon is drawn from the true elongation (real illumination and side), not the phase's icon.
 *
 * BiologicClock v10 (issue #652): the text panel is gone. The dial has two views: the dial alone (1) and the dial with the Year and Day
 * rings outside (3); one tap toggles them, nothing opens text. Under the dial one pill, «Open Equilibrium →», is the door to the full
 * Equilibrium section (`/build/equilibrium`); it replaces the «+ tap» chip. The clay, its
 * SVG grooves, rings, wordmark, crown and finishes are untouched (the redo of #652 / #653 after the revert b0ae69a draws no image behind the dial).
 *
 * BiologicClock v9 (issue #608): Year and Day are two thin plasma rings OUTSIDE the clay rim (view 3): four sections each with gaps (Year: the
 * four seasons from the birthday; Day: night, morning, day, evening), lived and ahead the same width (lived dim, ahead glowing), a bright
 * dot at now and a short label (Philosopher) near it. The clay disc stays dial-sized. The side button is gone: a knurled crown sits
 * outside the rim at 3 o'clock (Crown v2, replaces the bezel index) with three gold sockets above it; a tap or a swipe on the crown moves the
 * light to the next socket and switches the finish. The glow is stacked
 * strokes (no SVG filter, no canvas), so it renders the same in Safari.
 *
 * BiologicClock v8 (issue #574): Rings v7 item 9 (Year and Day carry the same inlay and «Light flow» as Moon and Week; the four seasons
 * have their own colours), the craft layer (a moonlit dry-clay disc, rings carved in it and inlaid with light, silver wire for
 * what is lived, three finishes and a side button), the ЭКВИЛИБРИУМ word ring and Sasha's emblem in the centre, and the centre
 * words v8 (Philosopher: four lines, name regular and energy bold, symmetric about the centre). The clay, the word ring and the
 * emblem are pre-rendered images (`public/assets/equilibrium/clay/`); only the state (which inlays glow, where now is) is live SVG.
 * No WebGL, no canvas, no runtime SVG filters.
 *
 * BiologicClock v7 (Rings v7, issue #532) — segmented rings: Moon 8 segments, Week 7, butt caps and small gaps; stroke grows with the
 * radius (15 × r / 84); each Moon segment is as bright as that phase is lit; ahead = full-width segment with the «Light flow»
 * gradient along its arc, lived = the same colour as a thin line (30% width, opacity .85); the current segment is split at now.
 * Phase names the player reads are the neutral ones (`moonPhaseName`); the engine keeps the astronomical names as keys.
 * The v6.2 notes below still describe the views, the centre and the card.
 *
 * BiologicClock v6.2 — the player's own clock (docs/specs/equilibrium/biologic_clock_rings_spec.md;
 * issues #381, #385, #405, #434). Two concentric rings, outside in: Moon (8 phases, New Moon at the top)
 * and Week (7 days, Monday at the top), both clockwise. Three views, one tap on the dial cycles
 * them: 1 dial only (default) → 2 dial + card → 3 + two thin rings OUTSIDE (Day gold, then Year
 * silver) → back to 1. Moon and Week never move or resize; the dial grows outward.
 *
 * One grammar on every ring: the current phase is one large glowing symbol, what is lived is dim,
 * what is ahead is bright. Centre: two addressed words, each under its cycle's name in small caps
 * (`FULL MOON` over «Harvesting» in the moon colour, `TUESDAY` over «Action» in the day's chakra
 * colour), with the small moon / planet beside the word. The card is one grid per ring: label with
 * address and time left, current symbol + word with `was … · next …`, one meaning sentence.
 * It shows cycles only: no progress, scores, streaks, actions, clock time or Do now.
 *
 * ONE ENGINE: every value comes from `getAllCyclesV2` / `getLunarState` at one `nowMs`. Words are the engine's:
 * phase word = first word of `MOON_PHASES[i].energy` / `PLANETARY_DAYS[i].energy`, meaning = the
 * rest of the moon energy / the day's `description`. The only values not in the engine are the day
 * fraction (local time / 24h) for the gold arc and the days to the next birthday, taken from the
 * same `nowMs`.
 *
 * `BiologicClockFace` is the pure view (cycles + now + birthday in, dial + card out);
 * `BiologicClock` is the connected one the screens use.
 */

const C = 100; // centre of the 200 x 200 viewBox (Moon and Week live in it in every view)

/** Ring radii. Moon and Week keep size and place in all views (their stroke grows with the radius: 15 × r / 84). */
const RING = { moon: 84, week: 56 } as const;
/** Stroke width grows with the radius (Rings v7 item 2): Moon r 84 → 15, Week r 56 → 10. */
const MOON_STROKE = 15;
export const ringStroke = (r: number): number => (MOON_STROKE * r) / RING.moon;
/** Half a gap, in turns, at each end of every segment (~1.4°). */
export const SEG_GAP = 0.004;
/** The neighbour's colour at each end of a segment's «Light flow» gradient. */
const FLOW_BLEND = 0.35;
/**
 * Year (L-15, §0, Sasha's picture): the outer cycle is a thin track on the rim, inside the electrum edge (r 97 of the disc's 100), always drawn, with the
 * birthday dot at 12 o'clock and a spark at «now». The glowing arc is the part LIVED since the birthday, from 12 clockwise to now (L-12). The glow is two
 * stacked strokes (no SVG filter) that stay inside the rim, so it never leaves the disc.
 */
export const YEAR = {
  r: 97, trackW: 2.4, coreW: 1.4, glowW: [3.4, 2.4] as readonly number[], glowOpacity: [0.14, 0.26] as readonly number[], glowMaxW: 5.8,
  dotR: 2.2, sparkR: 1.5, sparkRays: 8, sparkRay0: 2.3, sparkRay1: 3.5, pieceDeg: 3,
} as const;
const MOON_R = 6; // the other moons: small quiet marks
const MOON_R_NOW = 11; // the current moon (craft layer: it fits inside its ring, v19)
const MOON_NOW_INWARD = 1.5; // its centre sits this far inside the Moon ring radius
const PLANET_R = 5.5; // fits the 10-wide Week stroke
const PLANET_R_NOW = 11; // today's planet, the same size as the current moon (v27)
const SATURN_SCALE = 1.7; // the rings make Saturn's disc small
const SUN_DISC = 0.88; // the Sun PNG: the disc is ~88% of the square image, black bars around

// ── Centre words v8 (Philosopher): four lines, symmetric about the dial centre, in % of the dial diameter ──
/** Line centres: moon name, moon energy, [emblem], day name, day energy. */
export const CENTRE_LINES = [-0.155, -0.1, 0.1, 0.155] as const;
const CENTRE_FONT_RATIO = 0.05; // 5% of the dial diameter …
const CENTRE_FONT_MIN_PX = 12; // … never under 12 px
/** The widest a centre line may run, in viewBox units, per line: the chord inside the Week ring (r 56 − 5) less a margin. */
const CENTRE_CLEAR_R = 50;
/** The emblem is 26/200 of the dial size. */
export const EMBLEM_RATIO = 26 / 200;

// ── Word ring (variant C): ЭКВИЛИБРИУМ carved between the Moon and the Week rings, a pre-rendered image per finish ──
export const WORD_RING_R = 68.8;
export const WORD_RING_LETTER = 8.2;

const PLANET_URL = (planet: string) => `/assets/equilibrium/planets/${planet.toLowerCase()}.png`;

/** Chakra colour per weekday, Monday first (`PLANETARY_DAYS` order). */
const WEEK_COLOURS = ["#5b4fc4", "#c9483c", "#3f84d0", "#9a62d6", "#e48a3c", "#e8c447", "#4fb06e"] as const;
/**
 * L-14 (§0): the lit Week inlays carry the gamut and brightness of the picture, «colourful but not loud»: the stone colour of each lit day, tuned so that
 * the rendered inlay (with its soft core, glint and «Light flow») has the picture's mean colour, ΔE2000 ≤ 3 per inlay (docs/specs/equilibrium/clock/etalon/
 * tools/measure-clock-b.py). Hues are the chakra colours of K-GRM-4 (`WEEK_COLOURS`), a little deeper; the Sunday green is not in the picture's lit part and
 * stays the chakra green. Words, glows and tracks still use the pure `WEEK_COLOURS`.
 */
export const WEEK_INLAY_COLOURS: readonly string[] = ["#463bb9", "#c83014", "#2277c2", "#8748c0", "#cb7218", "#ded957", "#4fb06e"];
const MOON_GLOW = "#fff4dc"; // warm white
const NIGHT = "#070b16"; // the Year track's groove
const MOON_DARK = "#343640"; // a new moon: dark
const MOON_LIT = "#fff1d6"; // a full moon: cream
/** How lit each phase is, in `MOON_PHASES` order (New Moon … Waning Crescent): the segment colour is a mix by this. */
export const MOON_ILLUMINATION = [0.03, 0.25, 0.5, 0.8, 1, 0.8, 0.5, 0.25] as const;
const SUN_GLOW = "#ff9a3c";

// ── Craft layer: ink, silver wire, urushi, the finishes ──
const WIRE = "#c9ced8"; // lived = silver wire (nunome zōgan)
const URUSHI = "#120f0c"; // the black lacquer hairline around an inlay
/** Bevel angle jitter of a hand-cut segment end, ± degrees. */
const CUT_JITTER_DEG = 0.1;

// ── Contrast: text must reach WCAG AA (4.5:1) on the clay it sits on ──
const hexToRgb = (hex: string): [number, number, number] =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
const channel = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
/** WCAG contrast ratio of two #rrggbb colours. */
export const contrastRatio = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const toHex = (rgb: number[]) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
/** `a` mixed towards `b` by `t` (0 = a, 1 = b), both #rrggbb. */
export const mixHex = (a: string, b: string, t: number): string => {
  const [ra, rb] = [hexToRgb(a), hexToRgb(b)];
  return toHex(ra.map((v, i) => v + (rb[i] - v) * t));
};
/** The Moon ring's eight segment colours: dark → cream by how lit the phase is. */
export const MOON_SEGMENT_COLOURS: readonly string[] = MOON_ILLUMINATION.map((k) => mixHex(MOON_DARK, MOON_LIT, k));

/** Perceived brightness (Rec. 601 luma of the sRGB values, as image tools report it), 0..255. */
const luma = (hex: string): number => {
  const [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b;
};
/**
 * L-13 (§0): the lived part of the Moon is filled with moonlight about 25% brighter than the picture's (mean luminance +20 to 30% against the etalon
 * commit `64e31f0`). The gain is `MOON_LIVED_BOOST` at a dark phase and fades to none at the full moon, so the order of the phases (K-GRM-3) holds and no
 * lived inlay is brighter than the full moon's own cream `MOON_LIT`, which stays below the current moon's highlight (`MOON_GLOW`).
 */
export const MOON_LIVED_BOOST = 0.38;
export const moonLivedColour = (illumination: number): string => {
  const mix = (k: number) => mixHex(MOON_DARK, MOON_LIT, k);
  const base = luma(mix(illumination));
  // a soft ceiling just under the full moon's cream (it is reached only at illumination 1), so two bright phases never merge into one
  const ceiling = 0.15 * base + 0.85 * luma(MOON_LIT);
  const target = Math.min(ceiling, base * (1 + MOON_LIVED_BOOST * (1 - illumination ** 3)));
  let lo = illumination;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (luma(mix(mid)) < target) lo = mid;
    else hi = mid;
  }
  return mix(hi);
};
/** The eight lived-Moon inlay colours, in `MOON_PHASES` order (the same index as `MOON_SEGMENT_COLOURS`). */
export const MOON_LIVED_COLOURS: readonly string[] = MOON_ILLUMINATION.map(moonLivedColour);

/**
 * The Year ring's colours (f6c463e, kept by §0 L-15): the colour belongs to the POSITION on the ring, from the birthday (turn 0, top) clockwise to the
 * next one (turn 1), bright yellow → deep yellow → orangish → amber → deep orange-amber. Linear mix between the stops, so the colour never steps.
 * The glowing arc is what has been LIVED, from 12 clockwise to now (L-12, L-15); it is not a fuel gauge any more. [turn, core, glow].
 */
const YEAR_STOPS: ReadonlyArray<readonly [number, string, string]> = [
  [0, "#fff07a", "#ffe04a"],
  [0.25, "#ffd23c", "#ffc21e"],
  [0.5, "#ffb53a", "#ffa01e"],
  [0.75, "#ff9a2a", "#ff8418"],
  [0.875, "#f57a1c", "#e86410"],
  [1, "#e8661a", "#d8540c"],
];
const yearStopMix = (turn: number, which: 1 | 2): string => {
  const x = Math.min(1, Math.max(0, turn));
  let i = 0;
  while (i < YEAR_STOPS.length - 2 && x > YEAR_STOPS[i + 1][0]) i++;
  const [t0, ...a] = YEAR_STOPS[i];
  const [t1, ...b] = YEAR_STOPS[i + 1];
  return mixHex(a[which - 1], b[which - 1], (x - t0) / (t1 - t0));
};
/** The Year ring's core colour at a position (0 = birthday … 1 = next birthday). */
export const YEAR_COLOUR_AT = (turn: number): string => yearStopMix(turn, 1);
/** The Year ring's glow colour at a position. */
export const YEAR_GLOW_AT = (turn: number): string => yearStopMix(turn, 2);
/**
 * The extra halo on the lit Year ring after the birthday, by whole days since it: the birthday itself the strongest, the 2 days after about half,
 * then none. `radius` scales the glow strokes' width (1 = normal), `opacity` is the extra on their opacity (0.6 = +60%).
 */
export const YEAR_BIRTHDAY_GLOW = (daysSinceBirthday: number | null): { radius: number; opacity: number } =>
  daysSinceBirthday === 0 ? { radius: 2, opacity: 0.6 }
  : daysSinceBirthday === 1 || daysSinceBirthday === 2 ? { radius: 1.5, opacity: 0.3 }
  : { radius: 1, opacity: 0 };

/** A colour a little darker or lighter (towards `to`) until it reaches `min`:1 on a background of luminance `bgLum`. */
const reachContrast = (hex: string, bgLum: number, to: "#ffffff" | "#000000", min = 4.5): string => {
  let mix = 0;
  let out = hex;
  const ratio = (c: string) => {
    const l = luminance(c);
    return (Math.max(l, bgLum) + 0.05) / (Math.min(l, bgLum) + 0.05);
  };
  while (ratio(out) < min && mix < 1) {
    mix += 0.02;
    out = mixHex(hex, to, mix);
  }
  return out;
};

/** The clay finishes (Craft layer, «Finishes + side button»): same rings and inlay, only the tile, the ink and the word colours change. */
export type Finish = "wheel" | "dry" | "moonlit";
export const FINISHES: readonly Finish[] = ["wheel", "dry", "moonlit"];
export const DEFAULT_FINISH: Finish = "moonlit";
export const FINISH_KEY = "bioclock-finish";
export const nextFinish = (f: Finish): Finish => FINISHES[(FINISHES.indexOf(f) + 1) % FINISHES.length];

/**
 * Per finish: its name (the aria-label), the clay tile and the word ring, the ink of the moon words, and the luminance of the
 * clay under the words (measured on the tile at full moonlight, with the moonlit centre plate) that the day words must beat by 4.5:1.
 * `dim`: the moonlight may dim the disc (CSS brightness 0.55 … 1). Only the dark finish can: dark ink on beige clay is at 4.6:1 already.
 * `base`: the plain clay colour that carries the disc beyond the tile in view 3 (the tile is the 200-unit dial with the Moon and Week grooves baked in).
 */
export type GrooveInk = { floor: string; shade: string; lip: string };
export const FINISH_STYLE: Record<Finish, { name: string; tile: string; word: string; ink: string; bg: number; tone: "light" | "dark"; dim: boolean; base: string; groove: GrooveInk }> = {
  wheel: { name: "Wheel clay", tile: "clay-wheel.webp", word: "wordmark-wheel.webp", ink: "#2b2620", bg: 0.3, tone: "dark", dim: false, base: "#948a81", groove: { floor: "#443c35", shade: "#1f1a15", lip: "#f1e6d4" } },
  dry: { name: "Dry clay", tile: "clay-dry.webp", word: "wordmark-dry.webp", ink: "#2b2620", bg: 0.3, tone: "dark", dim: false, base: "#998f85", groove: { floor: "#4a423a", shade: "#231d17", lip: "#f4eadb" } },
  moonlit: { name: "Moonlit clay", tile: "clay-moonlit.webp", word: "wordmark-moonlit.webp", ink: "#efe9dc", bg: 0.075, tone: "light", dim: true, base: "#505767", groove: { floor: "#1e222d", shade: "#090c14", lip: "#c4d0ee" } },
};
/** The day word's colour per finish: the same cream-gold as the moon words on Moonlit (L-7, the picture); the deep chakra tone on beige (Thursday #4a2a78). */
export const dayWordColour = (finish: Finish, day: number): string => {
  const style = FINISH_STYLE[finish];
  // L-7 (§0, the picture): on Moonlit all four centre lines are one cream-gold, the day words included («saturday / structure» is cream, not yellow)
  if (finish === "moonlit") return style.ink;
  // beige clay: Sasha's deep Thursday #4a2a78 is 3.7:1 on the measured tile (5.5:1 on the #c4b4a0 he specified it for), so it is
  // darkened just to AA like the other days
  if (day === 3) return reachContrast("#4a2a78", style.bg, "#000000");
  return reachContrast(WEEK_COLOURS[day], style.bg, style.tone === "light" ? "#ffffff" : "#000000");
};
/** The same seven colours for words on the default finish (Moonlit). */
export const WEEK_TEXT_COLOURS: readonly string[] = WEEK_COLOURS.map((_, i) => dayWordColour(DEFAULT_FINISH, i));

const CLAY = (file: string) => `/assets/equilibrium/clay/${file}`;

/** How lit the moon is, 0 (new) … 1 (full), from the engine's progress through the cycle (the same formula as the village sky). */
export const moonIllumination = (progress: number): number => Math.min(1, Math.max(0, (1 - Math.cos(progress * 2 * Math.PI)) / 2));
/**
 * Is the moon above the horizon at this local hour? It crosses the meridian at about noon at New Moon and at midnight at Full
 * Moon (12 h + 24 h × progress); it is up about 6 h either side of that. An approximation, enough to put the sheen on the right side.
 */
export const moonIsUp = (progress: number, hour: number): boolean => {
  const transit = (12 + 24 * progress) % 24;
  const d = Math.abs(hour - transit);
  return Math.min(d, 24 - d) < 6;
};
/**
 * Moonlight on the clay (Craft layer item 8): the disc brightness 0.55 … 1 with tonight's illumination (dark finish only),
 * the glints' opacity 0.15 … 1, the sheen on the moon's side of the sky (upper right while the moon is up, else a warm upper left).
 */
export const moonlight = (illumination: number, up: boolean, dim: boolean) => ({
  brightness: dim ? 0.55 + 0.45 * illumination : 1,
  glints: 0.15 + 0.85 * illumination,
  sheen: up
    ? `radial-gradient(circle at 78% 22%, rgba(223, 232, 255, ${(0.03 + 0.11 * illumination).toFixed(3)}) 0, rgba(223, 232, 255, 0) 38%)`
    : "radial-gradient(circle at 22% 22%, rgba(255, 246, 224, 0.06) 0, rgba(255, 246, 224, 0) 38%)",
});

/** What the clock reads and writes in `localStorage`: the finish. */
type ClockStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const browserStorage = (): ClockStorage | null => {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
};

/** The remembered finish; Moonlit when nothing (valid) is stored. The same on the village and the profile. */
export const loadFinish = (storage: ClockStorage | null): Finish => {
  try {
    const v = storage?.getItem(FINISH_KEY);
    if (v === "wheel" || v === "dry" || v === "moonlit") return v;
  } catch {
    /* storage blocked: the default */
  }
  return DEFAULT_FINISH;
};

export const saveFinish = (storage: ClockStorage | null, finish: Finish): void => {
  try {
    storage?.setItem(FINISH_KEY, finish);
  } catch {
    /* private mode: the choice just lasts this visit */
  }
};

/** Point on a circle of radius `r`, `turn` = 0..1 from the top, clockwise. */
const polar = (r: number, turn: number) => {
  const a = turn * 2 * Math.PI - Math.PI / 2;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const f = (n: number) => n.toFixed(2);

/** A stroke arc of radius `r` from turn `a0` to `a1` (a1 > a0). Empty when there is nothing to draw. */
const arcPath = (r: number, a0: number, a1: number): string => {
  const lo = Math.max(0, a0);
  const hi = Math.min(1, a1);
  if (hi - lo < 0.0005) return "";
  if (hi - lo > 0.9995) {
    const [x0, y0] = polar(r, 0);
    const [x1, y1] = polar(r, 0.5);
    return `M${f(x0)} ${f(y0)} A${r} ${r} 0 1 1 ${f(x1)} ${f(y1)} A${r} ${r} 0 1 1 ${f(x0)} ${f(y0)}`;
  }
  const [x0, y0] = polar(r, lo);
  const [x1, y1] = polar(r, hi);
  return `M${f(x0)} ${f(y0)} A${r} ${r} 0 ${hi - lo > 0.5 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
};

// ── Words, straight from the engine ──
/** «Prepping · Prep for harvest · …» → «Prepping»; «Renewal» stays whole. One word per moment: the engine's (the village caption takes it from there too). */
export { phaseWord };
/** The rest of a moon energy string: «Prep for harvest · Set up infrastructure · Get the help». */
export const moonMeaning = (energy: string): string => energy.split(" · ").slice(1).join(" · ");

/** «1 d 21 h»; under a day «7 h»; under an hour «under 1 h». */
export const formatTimeLeft = (days: number): string => {
  const totalHours = Math.max(0, Math.round(days * 24));
  const d = Math.floor(totalHours / 24);
  const h = totalHours % 24;
  if (d === 0 && h === 0) return "under 1 h";
  if (d === 0) return `${h} h`;
  return `${d} d ${h} h`;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Whole days from today to the next birthday and its «4 Jan» label; null for a malformed birthday. */
export const daysToBirthday = (birthday: string, nowMs: number): { days: number; label: string } | null => {
  const parts = birthday.split("-");
  if (parts.length !== 3) return null;
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);
  if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= 31)) return null;
  const now = new Date(nowMs);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  let next = new Date(now.getFullYear(), month - 1, day).getTime();
  if (next < today) next = new Date(now.getFullYear() + 1, month - 1, day).getTime();
  return { days: Math.round((next - today) / 86_400_000), label: `${day} ${MONTHS[month - 1]}` };
};

/** Whole local days from the last birthday (today counts as 0) to now; null for a malformed birthday. */
export const daysSinceBirthday = (birthday: string, nowMs: number): number | null => {
  const parts = birthday.split("-");
  if (parts.length !== 3) return null;
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);
  if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= 31)) return null;
  const now = new Date(nowMs);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  let last = new Date(now.getFullYear(), month - 1, day).getTime();
  if (last > today) last = new Date(now.getFullYear() - 1, month - 1, day).getTime();
  return Math.round((today - last) / 86_400_000);
};

/** Keys that activate the dial like a button. */
export const isActivationKey = (key: string): boolean => key === "Enter" || key === " ";

const mod = (n: number, m: number) => ((n % m) + m) % m;

type Fmt = (key: string, english: string, vars?: Record<string, string | number>) => string;
const makeFmt = (t: TFunction): Fmt => (key, english, vars) => String(t(key, { defaultValue: english, ...vars }));

/** A real-phase moon: `MoonOrb` placed by its centre on the dial. */
const MoonAt = ({ x, y, r, phaseIndex, elongationDeg }: { x: number; y: number; r: number; phaseIndex: number; elongationDeg?: number }) => {
  const size = (r * 2) / 0.92; // MoonOrb draws the disc at 46% of its box
  return (
    <g transform={`translate(${f(x - size / 2)} ${f(y - size / 2)})`}>
      <MoonOrb phaseIndex={phaseIndex} elongationDeg={elongationDeg} size={size} />
    </g>
  );
};

/**
 * A planet photo placed by its centre. `scale` > 1 for Saturn. The Sun PNG is a square crop with
 * black bars and a cut corona: it is drawn through a circular mask (the disc is ~88% of the image)
 * with our own glow.
 */
const PlanetAt = ({ x, y, r, planet, uid }: { x: number; y: number; r: number; planet: string; uid: string }) => {
  if (planet === "Sun") {
    // the disc must fill radius r: draw the image 1/0.88 larger and clip to the disc
    const s = r / SUN_DISC;
    return (
      <>
        <circle cx={f(x)} cy={f(y)} r={f(r * 1.45)} fill={`url(#bc-glow-sun-${uid})`} />
        <image
          href={PLANET_URL(planet)}
          x={f(x - s)}
          y={f(y - s)}
          width={f(s * 2)}
          height={f(s * 2)}
          preserveAspectRatio="xMidYMid meet"
          clipPath={`url(#bc-sun-clip-${uid})`}
          data-sun-mask="true"
        />
      </>
    );
  }
  const s = planet === "Saturn" ? r * SATURN_SCALE : r;
  return (
    <image
      href={PLANET_URL(planet)}
      x={f(x - s)}
      y={f(y - s)}
      width={f(s * 2)}
      height={f(s * 2)}
      preserveAspectRatio="xMidYMid meet"
    />
  );
};

const MoonSymbol = ({ phaseIndex, size }: { phaseIndex: number; size: number }) => <MoonOrb phaseIndex={phaseIndex} size={size} />;
const PlanetSymbol = ({ planet, size }: { planet: string; size: number }) => {
  const img = (
    <img
      src={PLANET_URL(planet)}
      alt=""
      width={size}
      height={size}
      className={`bio-clock__planet-img${planet === "Saturn" ? " is-saturn" : ""}${planet === "Sun" ? " is-sun" : ""}`}
    />
  );
  // the Sun: round mask + our own glow (CSS `.bio-clock__sun`)
  return planet === "Sun" ? <span className="bio-clock__sun" style={{ width: size, height: size }}>{img}</span> : img;
};

/** A stable pseudo-random number in -1..1 from an integer seed (a hand-cut end must not change between renders). */
const jitter = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};
/** A hand-cut end: the angle off by up to ±0.1°, in turns. */
const cutEnd = (turn: number, seed: number): number => turn + (jitter(seed) * CUT_JITTER_DEG) / 360;

/** Share of the groove the inlay fills (the rest is the lacquer hairline and the clay wall). */
const INLAY = 0.8;
/** The urushi hairline is this much wider than the inlay (total, in units). */
const URUSHI_EXTRA = 1.6;

/**
 * One ring segment `a0..a1` (turns, the gaps between segments already taken off), set into the groove. One grammar on the Moon and the Week
 * (L-12, §0): only what has PASSED is lit.
 * - the part BEFORE `now` (the part lived) is an inlay: a black urushi hairline, the coloured stone at 80% of the ring width (with the «Light flow»
 *   gradient along its arc when `prev` and `next` are given: the start is `FLOW_BLEND` of the way to the previous segment's colour, the middle its own,
 *   the end `FLOW_BLEND` towards the next), a soft core of light, a bevel glint on the outer edge and a shade on the inner one;
 * - the part AFTER `now` (the future) is dark: an empty channel with a thin silver wire along the groove's centre, a white hair on it and a trace of
 *   the segment colour.
 * `lit` (0 … 1, from `inlayLit`) is the fraction of the inlay already lived: 1 = the whole inlay, 0 = all dark, in between it is split at that fraction of the
 * inlay's own length (so Wednesday noon is exactly half of Wednesday's inlay), and `data-lit` says it. Both ends are cut by
 * hand (a stable ±0.1°). (`bio-clock__arc-ahead` is the lit band's look class and `bio-clock__arc-lived` the wire's: the names are
 * older than the grammar, and the CSS and the tests keep them.)
 */
const RingSegment = ({
  gid, r, a0, a1, lit: litShare, colour, prev, next, className, data, seed = 0,
}: {
  gid: string; r: number; a0: number; a1: number; lit: number; colour: string; prev: string; next: string;
  className?: string; data?: Record<string, string | number>; seed?: number;
}) => {
  const width = ringStroke(r);
  const inlay = width * INLAY;
  const c0 = cutEnd(a0, seed * 2 + 1);
  const c1 = cutEnd(a1, seed * 2 + 2);
  const share = Math.min(1, Math.max(0, litShare));
  const split = c0 + share * (c1 - c0);
  const dark = arcPath(r, split, c1); // the future: the thin wire
  const lit = arcPath(r, c0, split); // the lived part: the inlay
  const [x0, y0] = polar(r, c0);
  const [x1, y1] = polar(r, c1);
  const half = inlay / 2;
  const glint = lit ? arcPath(r + half - 0.35, c0, split) : "";
  const shade = lit ? arcPath(r - half + 0.45, c0, split) : "";
  const wire = Math.max(width * 0.12, 1.1);
  return (
    <g className={className} {...data} data-lit={share.toFixed(3)}>
      {lit && (
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={f(x0)} y1={f(y0)} x2={f(x1)} y2={f(y1)}>
          <stop offset="0" stopColor={mixHex(colour, prev, FLOW_BLEND)} />
          <stop offset="0.5" stopColor={colour} />
          <stop offset="1" stopColor={mixHex(colour, next, FLOW_BLEND)} />
        </linearGradient>
      )}
      {dark && (
        <g fill="none" strokeLinecap="butt">
          <path className="bio-clock__arc-lived" d={dark} stroke={WIRE} strokeWidth={f(wire)} strokeOpacity={0.85} />
          <path d={dark} stroke="#fff" strokeWidth={0.5} strokeOpacity={0.35} />
          <path d={dark} stroke={colour} strokeWidth={f(width * 0.05)} strokeOpacity={0.35} />
        </g>
      )}
      {lit && (
        <g fill="none" strokeLinecap="butt">
          <path className="bio-clock__arc-urushi" d={lit} stroke={URUSHI} strokeOpacity={0.85} strokeWidth={f(inlay + URUSHI_EXTRA)} />
          <path className="bio-clock__arc-ahead" d={lit} stroke={`url(#${gid})`} strokeWidth={f(inlay)} />
          <path className="bio-clock__arc-core" d={lit} stroke="#fff" strokeOpacity={0.22} strokeWidth={f(inlay * 0.3)} />
          <path className="bio-clock__arc-glint" d={glint} stroke="#fff" strokeOpacity={0.55} strokeWidth={0.7} />
          <path className="bio-clock__arc-shade" d={shade} stroke="#000" strokeOpacity={0.3} strokeWidth={0.9} />
        </g>
      )}
    </g>
  );
};

// ── Crisp v1 (issue #614): the grooves are vector arcs carved in a plain clay tile ──
/** A groove is the ring's stroke plus this much (the inlay and its lacquer hairline sit inside it). */
const GROOVE_PAD = 1.6;
/** Half a bridge of clay between two grooves, in turns (a little less than the inlay's own gap). */
const GROOVE_BRIDGE = SEG_GAP * 0.7;
const GROOVE_RINGS = [{ r: RING.moon, n: 8 }, { r: RING.week, n: 7 }] as const;
const grooveWidth = (r: number): number => ringStroke(r) + GROOVE_PAD;
/** One smooth circular arc per segment of the ring: no straight edges except the radial ends. */
export const grooveArcs = (r: number, n: number): string[] =>
  Array.from({ length: n }, (_, i) => arcPath(r, i / n + GROOVE_BRIDGE, (i + 1) / n - GROOVE_BRIDGE));

/**
 * The carved channels of the Moon and Week rings, drawn in the dial's own SVG at its real size (never a bitmap, so they are as crisp at 1400 px
 * as at 200 px). One light from the upper left: a dark floor with an inner shadow along the upper-left walls (the floor shape shifted down-right
 * over a darker one, clipped to the groove by a mask) and a pale lip peeking out of the lower-right edge. No filter.
 */
const ClayGrooves = ({ ink, uid }: { ink: GrooveInk; uid: string }) => {
  const shapes = GROOVE_RINGS.map(({ r, n }) => ({ d: grooveArcs(r, n).join(" "), w: grooveWidth(r) }));
  const mask = `bc-groove-mask-${uid}`;
  const paths = (stroke: string, opacity: number, key: string, extra?: { transform?: string }) =>
    shapes.map((sh) => <path key={`${key}-${sh.w}`} d={sh.d} stroke={stroke} strokeOpacity={opacity} strokeWidth={f(sh.w)} transform={extra?.transform} />);
  return (
    <g className="bio-clock__channels" aria-hidden="true" fill="none" strokeLinecap="butt">
      <mask id={mask} maskUnits="userSpaceOnUse" x={-10} y={-10} width={220} height={220}>
        {shapes.map((sh) => <path key={sh.w} d={sh.d} stroke="#fff" strokeWidth={f(sh.w)} />)}
      </mask>
      <g className="bio-clock__channel-lip">{paths(ink.lip, 0.2, "lip", { transform: "translate(0.5 0.6)" })}</g>
      <g className="bio-clock__channel-floor" mask={`url(#${mask})`}>
        {paths(ink.shade, 0.95, "shade")}
        {paths(ink.floor, 0.95, "floor", { transform: "translate(0.9 1.1)" })}
      </g>
    </g>
  );
};

/** A circle of clay that the ring's thin lines must not cross: the moon or planet disc sitting on that ring. */
export type Disc = { x: number; y: number; r: number };

// ── Year (L-15): the thin track on the rim, the part lived lit from 12, the birthday dot and the spark at now ──
/** The lit arc is cut into short pieces (3°), each in its own colour by position, so it reads as one smooth gradient and never steps. */
const YEAR_PIECE_TURN = YEAR.pieceDeg / 360;
/** An opaque core piece runs 0.15° into the next one, so no seam shows between them. */
const YEAR_OVERLAP = 0.15 / 360;
const yearPieces = (to: number): Array<{ from: number; to: number; mid: number }> => {
  const n = Math.max(1, Math.ceil(to / YEAR_PIECE_TURN - 1e-9));
  const step = to / n;
  return Array.from({ length: n }, (_, i) => ({ from: i * step, to: (i + 1) * step, mid: (i + 0.5) * step }));
};

/**
 * The Year ring. `lived` = the part of the year lived since the last birthday, in turns (0 … 1), or null for a guest (no birthday: a neutral silver track,
 * no light, no dot, no spark). The lit arc runs from 12 o'clock clockwise to now; `halo` widens the glow on the birthday and the two days after (K-YR-3).
 */
const YearRing = ({
  lived, halo, uid, title,
}: { lived: number | null; halo: { radius: number; opacity: number }; uid: string; title?: string }) => {
  const litTurn = lived === null ? 0 : Math.min(1, Math.max(0, lived));
  const pieces = litTurn > 0.0005 ? yearPieces(litTurn) : [];
  const glowW = (k: number) => Math.min(YEAR.glowMaxW, k * halo.radius);
  const glowOpacity = (i: number) => Math.min(1, YEAR.glowOpacity[i] * (1 + halo.opacity));
  const [bx, by] = polar(YEAR.r, 0);
  const [sx, sy] = polar(YEAR.r, litTurn);
  const sparkColour = YEAR_COLOUR_AT(litTurn);
  return (
    <g className="bio-clock__ring" data-ring="year" data-year-lit={lived === null ? "none" : litTurn.toFixed(3)}>
      {title && <title>{title}</title>}
      <g className="bio-clock__year-track" fill="none" aria-hidden="true">
        <circle cx={C} cy={C} r={YEAR.r} stroke={NIGHT} strokeOpacity={0.5} strokeWidth={YEAR.trackW} />
        <circle cx={C} cy={C} r={YEAR.r} stroke={WIRE} strokeOpacity={lived === null ? 0.5 : 0.18} strokeWidth={0.3} />
      </g>
      {pieces.length > 0 && (
        <g className="bio-clock__year-lit" fill="none" strokeLinecap="butt" aria-hidden="true">
          {/* every glow layer first, then every core, so a neighbour's glow never paints over a core */}
          {YEAR.glowW.flatMap((k, i) =>
            pieces.map((p) => (
              <path key={`${k}-${p.from}`} className="bio-clock__year-glow" d={arcPath(YEAR.r, p.from, p.to)} stroke={YEAR_GLOW_AT(p.mid)} strokeWidth={f(glowW(k))} strokeOpacity={glowOpacity(i)} />
            )),
          )}
          {pieces.map((p, i) => (
            <path key={p.from} className="bio-clock__year-core" d={arcPath(YEAR.r, p.from, i < pieces.length - 1 ? p.to + YEAR_OVERLAP : p.to)} stroke={YEAR_COLOUR_AT(p.mid)} strokeWidth={YEAR.coreW} />
          ))}
          <path className="bio-clock__year-hot" d={arcPath(YEAR.r, 0, litTurn)} stroke="#fff" strokeWidth={f(YEAR.coreW * 0.34)} strokeOpacity={0.55} />
        </g>
      )}
      {lived !== null && (
        <g aria-hidden="true">
          {/* the birthday dot at 12 o'clock: an orange bead in a cream ring, its halo widening on the birthday */}
          <g className="bio-clock__year-birthday" data-birthday-dot="" data-x={f(bx)} data-y={f(by)}>
            <circle cx={f(bx)} cy={f(by)} r={f(YEAR.dotR * 2 * halo.radius)} fill={`url(#bc-year-halo-${uid})`} fillOpacity={Math.min(1, 0.55 * (1 + halo.opacity))} />
            <circle cx={f(bx)} cy={f(by)} r={YEAR.dotR} fill={`url(#bc-year-dot-${uid})`} stroke="#fbe7c0" strokeWidth={0.55} />
          </g>
          {/* the spark at «now»: a small orange sun with eight short rays and a white heart */}
          <g className="bio-clock__year-spark" data-now-spark="year" data-x={f(sx)} data-y={f(sy)}>
            <circle cx={f(sx)} cy={f(sy)} r={5.2} fill={`url(#bc-year-halo-${uid})`} fillOpacity={0.8} />
            <g stroke={sparkColour} strokeWidth={0.45} strokeLinecap="round" strokeOpacity={0.95}>
              {Array.from({ length: YEAR.sparkRays }, (_, i) => {
                const a = (i / YEAR.sparkRays) * 2 * Math.PI;
                return <line key={i} x1={f(sx + YEAR.sparkRay0 * Math.cos(a))} y1={f(sy + YEAR.sparkRay0 * Math.sin(a))} x2={f(sx + YEAR.sparkRay1 * Math.cos(a))} y2={f(sy + YEAR.sparkRay1 * Math.sin(a))} />;
              })}
            </g>
            <circle cx={f(sx)} cy={f(sy)} r={YEAR.sparkR} fill={sparkColour} />
            <circle cx={f(sx)} cy={f(sy)} r={0.65} fill="#fff8ea" />
          </g>
        </g>
      )}
    </g>
  );
};

// ── Crown v2: a knurled crown outside the rim at 3 o'clock; three gold sockets above it hold the finishes ──
/**
 * Geometry in the dial's 200-unit viewBox (the rim's edge is x = 200 at 3 o'clock). The head is a cylinder ≈ 9% of the dial tall and ≈ 3% wide,
 * on a short stem that touches the rim and never enters the clay, centred exactly on y = 100 (3 o'clock). The sockets sit on the rim's centre
 * line (`pointR`) beside the crown (Crown v2 amendment, issue #614): the top, the middle and the bottom one at y = 100 − 6.4, 100, 100 + 6.4,
 * so each socket (r 2.3) lies inside the head's height (y 91 … 109). Clear of the Moon ring (91.5) and of the clay's edge (100).
 * The hit box is ≥ 44 × 64 px.
 */
const POINT_R = 95.75;
const POINT_DY = 6.4;
const POINT_STEP_DEG = (Math.asin(POINT_DY / POINT_R) * 180) / Math.PI;
export const CROWN = {
  pointR: POINT_R, pointDy: POINT_DY, firstDeg: -POINT_STEP_DEG, stepDeg: POINT_STEP_DEG, socketR: 2.3, travelMs: 350,
  stemX0: 200, stemX1: 202, stemHalfH: 5.5,
  headX0: 202, headX1: 207.6, headHalfH: 9, stripW: 1.2,
  hitPxW: 44, hitPxH: 64, dragStepPx: 18,
} as const;
/**
 * Ancient-futurist finish (spec «Ancient-futurist finish», sketch v12). Static; nothing is removed, the clays are untouched.
 * The crown's middle third is a smooth electrum band (the knurl stays at both ends); the moonlight seam runs along it and as one thin ring just
 * inside the outer rim (r 98.8: inside the clay edge at 100, outside the sockets' ring at 95.75 + 2.3), so it flows from the rim into the crown.
 * Cool light (core #d6e4ff, glow #5a78aa) against the warm Year fuel; the glow never reaches the clay's edge, so it cannot tint the Year ring.
 */
export const CROWN_BAND = { halfH: CROWN.headHalfH / 3 } as const;
export const MOON_SEAM = {
  core: "#b8cdff", glow: "#5a78aa", stone: "#e6eeff", rimR: 98.8,
  /**
   * core 1.1 units = 1.1 px on the 200 px phone dial, ≈ 3 px on a ≈ 600 px dial at 1280; the glow rings stay inside r 100.
   * Finish fixes (#661): the core is a clear moon-blue (it read white at #d6e4ff) and the #5a78aa glow is about twice as strong, so the blue shows at 200 px.
   */
  coreW: 1.1, glowW: [2.2, 1.8] as readonly number[], glowOpacity: [0.34, 0.6] as readonly number[], coreOpacity: 0.95,
} as const;
/**
 * Guilloché on the centre plate (L-9, §0): a fine engine-turned rose over the whole plate, under the words and the emblem, as in Sasha's picture.
 * Rings of one constant ON-SCREEN pitch (`pitchPx` CSS px between neighbouring rings at 200 px and at 716 px alike, `widthPx` thick), each ring
 * a gentle wave (`lobes` lobes, amplitude `wave` × the pitch) whose phase steps by `phaseStep` per ring, so neighbours weave into the rose.
 * The pitch stays well above one device pixel, so it never beats against the pixel grid (no moiré). No plate, no mask, no dimming under the
 * words (L-7): the lines are fine and soft enough for the words to read straight on them. Ink follows the clay.
 */
export const GUILLOCHE = {
  /** The rose runs from just inside the emblem out to the Week ring's inner edge (r 51) less the groove, in viewBox units. */
  rInner: 6, rOuter: 46.5,
  pitchPx: 2.6, widthPx: 0.55, opacity: 0.3,
  lobes: 36, wave: 0.5, phaseStep: 1.7, steps: 216,
  ink: { wheel: "#2b2620", dry: "#2b2620", moonlit: "#e4dbc6" } as Record<Finish, string>,
} as const;

/** The rose's rings for a dial whose one viewBox unit is `unitPx` CSS px: constant pitch on screen, so the line count follows the dial's size. */
export const guillocheRose = (unitPx: number): { pitch: number; width: number; rings: string[] } => {
  const u = Math.max(0.25, unitPx);
  const pitch = Math.round((GUILLOCHE.pitchPx / u) * 20) / 20; // viewBox units, a clean 0.05 step so a resize does not churn
  const width = Math.round((GUILLOCHE.widthPx / u) * 100) / 100;
  const n = Math.floor((GUILLOCHE.rOuter - GUILLOCHE.rInner) / pitch);
  const amp = GUILLOCHE.wave * pitch;
  const rings: string[] = [];
  for (let i = 0; i <= n; i++) {
    const r0 = GUILLOCHE.rInner + i * pitch;
    const pts: string[] = [];
    for (let k = 0; k < GUILLOCHE.steps; k++) {
      const th = (k / GUILLOCHE.steps) * 2 * Math.PI;
      const r = r0 + amp * Math.sin(GUILLOCHE.lobes * th + i * GUILLOCHE.phaseStep);
      pts.push(`${k === 0 ? "M" : "L"}${f(C + r * Math.sin(th))} ${f(C - r * Math.cos(th))}`);
    }
    rings.push(`${pts.join("")}Z`);
  }
  return { pitch, width, rings };
};

/** Sockets run top → bottom beside the crown: wheel (top), dry (middle), moonlit (bottom). */
/** The finish's socket, in turns from 12 o'clock: wheel at the top of the crown, dry in the middle (3 o'clock), moonlit at the bottom. */
export const finishPointTurn = (finish: Finish): number => 0.25 + (CROWN.firstDeg + FINISHES.indexOf(finish) * CROWN.stepDeg) / 360;

const GROOVE_FROM = 0.25 + (CROWN.firstDeg - 2) / 360;
const GROOVE_TO = 0.25 + (CROWN.firstDeg + 2 * CROWN.stepDeg + 2) / 360;
/** Knurl grooves along the head's axis: one line every 0.9 unit, clear of the end face where the light strip sits. */
const KNURL_STEP = 0.9;
const KNURL_Y0 = 100 - CROWN.headHalfH + 0.9;
const KNURL_ALL = Math.floor((2 * CROWN.headHalfH - 1.8) / KNURL_STEP) + 1;
/** The knurl stays at both ends; the middle third (the smooth band) has none. */
const KNURL_YS = Array.from({ length: KNURL_ALL }, (_, i) => KNURL_Y0 + i * KNURL_STEP).filter((y) => Math.abs(y - 100) > CROWN_BAND.halfH + 0.2);
const KNURL_GROOVES = KNURL_YS.length;
const crownKnurlPath = (): string => {
  const out: string[] = [];
  for (const y of KNURL_YS) {
    out.push(`M${f(CROWN.headX0 + 0.4)} ${f(y)} L${f(CROWN.headX1 - CROWN.stripW - 0.2)} ${f(y)}`);
  }
  return out.join(" ");
};
const CROWN_KNURL = crownKnurlPath();
/** Carved sun-ray ticks in the band, above and below the seam: slightly slanted, four lengths, never a mechanical row of identical bars. */
const CROWN_MARKS = [203.0, 203.9, 204.8, 205.7]
  .flatMap((x, i) => {
    const len = [1.6, 1.0, 1.9, 1.3][i];
    return [-1, 1].map((sgn) => `M${f(x)} ${f(100 + sgn * 0.95)} L${f(x + 0.25)} ${f(100 + sgn * (0.95 + len))}`);
  })
  .join(" ");

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The crown: a photoreal-style knurled cylinder (gradient shading, a specular band, fine grooves, a thin gold seam, a soft shadow; no filter, no
 * canvas) with a glowing warm-pearl light strip on its end face, and three gold-rimmed sockets above it, one per finish. The lit socket burns
 * with a halo and breathes slowly. The control is the crown itself: a tap, or a swipe up or down it (like turning it), presses it in by 1 unit,
 * switches the finish and sends the light along the rim groove to the next socket (a CSS rotation about the dial's centre). Enter / Space on the
 * button do the same. `prefers-reduced-motion`: no travel, no breathing, no press travel, no haptic. Without `onCycle` it is only a picture.
 */
const FinishCrown = ({
  finish, uid, hitUnitsW, hitUnitsH, label, onCycle,
}: { finish: Finish; uid: string; hitUnitsW: number; hitUnitsH: number; label: string; onCycle?: () => void }) => {
  const gesture = useRef<{ lastY: number; travel: number; steps: number } | null>(null);
  const dragged = useRef(false);
  const [pressed, setPressed] = useState(false);
  const step = () => {
    if (!onCycle) return;
    if (!prefersReducedMotion()) {
      try {
        navigator.vibrate?.(8); // one soft click where the device has a motor
      } catch {
        /* a browser that refuses: no click */
      }
    }
    onCycle();
  };
  const top = 100 - CROWN.headHalfH;
  const headW = CROWN.headX1 - CROWN.headX0;
  const stripX = CROWN.headX1 - CROWN.stripW;
  const stripH = 2 * CROWN.headHalfH - 2;
  const bandW = headW - CROWN.stripW; // the band stops at the end face, where the light strip sits
  const svg = (
    <svg className="bio-clock__crown-svg" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        {/* warm pewter, the rim's tone, shaded across the cylinder: dark edge, soft light, specular band, core, shade */}
        <linearGradient id={`bc-crown-metal-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b443a" />
          <stop offset="16%" stopColor="#8d8576" />
          <stop offset="30%" stopColor="#efe6d0" />
          <stop offset="46%" stopColor="#b6ab95" />
          <stop offset="78%" stopColor="#6d6557" />
          <stop offset="100%" stopColor="#38322a" />
        </linearGradient>
        <linearGradient id={`bc-crown-stem-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a342b" />
          <stop offset="35%" stopColor="#8a826f" />
          <stop offset="100%" stopColor="#2f2a23" />
        </linearGradient>
        <linearGradient id={`bc-crown-strip-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8c06a" />
          <stop offset="50%" stopColor="#fff4dc" />
          <stop offset="100%" stopColor="#e8c06a" />
        </linearGradient>
        {/* the smooth middle band: electrum, softer than the knurled ends (light from the upper left, one soft sheen) */}
        <linearGradient id={`bc-crown-band-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c7465" />
          <stop offset="28%" stopColor="#e9dfc6" />
          <stop offset="50%" stopColor="#cfc3a8" />
          <stop offset="100%" stopColor="#5f574a" />
        </linearGradient>
        {/* the moonstone cabochon: milky blue-white, lit from the upper left */}
        <radialGradient id={`bc-moonstone-${uid}`} cx="0.38" cy="0.34" r="0.75">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor={MOON_SEAM.stone} />
          <stop offset="100%" stopColor="#8fa6d4" />
        </radialGradient>
        <radialGradient id={`bc-moonstone-glow-${uid}`}>
          <stop offset="30%" stopColor="#bcd0ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#bcd0ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`bc-crown-halo-${uid}`}>
          <stop offset="20%" stopColor="#ffe9b0" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ffe9b0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* the rim groove the light runs in: a dark cut and a light lip, one light from the upper left like the ring grooves */}
      <g className="bio-clock__crown-groove" fill="none">
        <path d={arcPath(CROWN.pointR, GROOVE_FROM, GROOVE_TO)} stroke="#1d1812" strokeOpacity={0.5} strokeWidth={1.4} strokeLinecap="round" />
        <path d={arcPath(CROWN.pointR, GROOVE_FROM, GROOVE_TO)} stroke="#fff" strokeOpacity={0.2} strokeWidth={0.45} strokeLinecap="round" transform="translate(0.3 0.4)" />
      </g>

      {/* three gold-rimmed sockets along the crown, inside its height (top, middle, bottom): wheel, dry, moonlit */}
      {FINISHES.map((fin) => {
        const [x, y] = polar(CROWN.pointR, finishPointTurn(fin));
        return (
          <g key={fin} className={`bio-clock__crown-point${fin === finish ? " is-lit" : ""}`} data-finish-point={fin}>
            <circle className="bio-clock__crown-socket" cx={f(x)} cy={f(y)} r={f(CROWN.socketR - 0.45)} fill="#1b1712" stroke="#c9a25a" strokeWidth={0.8} />
            <circle cx={f(x - 0.6)} cy={f(y - 0.7)} r={0.4} fill="#fff" fillOpacity={0.22} />
          </g>
        );
      })}
      <g
        className="bio-clock__crown-light"
        data-finish-light={finish}
        style={{ transform: `rotate(${(finishPointTurn(finish) * 360).toFixed(1)}deg)`, transformOrigin: `${C}px ${C}px` }}
      >
        <circle className="bio-clock__crown-halo" cx={C} cy={f(C - CROWN.pointR)} r={3.7} fill={`url(#bc-crown-halo-${uid})`} fillOpacity={0.45} />
        <circle className="bio-clock__crown-gem" cx={C} cy={f(C - CROWN.pointR)} r={1.5} />
      </g>

      {/* the crown itself: shadow, stem, gold seam, knurled head, light strip on the end face */}
      <g className={`bio-clock__crown-body${pressed ? " is-pressed" : ""}`}>
        {/* the soft shadow falls to the right only, and grows evenly above and below: nothing pulls the crown off the 3 o'clock axis */}
        <rect className="bio-clock__crown-shadow" x={f(CROWN.stemX0 + 0.5)} y={f(top - 0.6)} width={f(CROWN.headX1 - CROWN.stemX0 + 0.6)} height={2 * CROWN.headHalfH + 1.2} rx={1.8} fill="#000" fillOpacity={0.12} />
        <rect className="bio-clock__crown-shadow" x={f(CROWN.headX0 + 0.5)} y={f(top - 0.3)} width={f(headW + 0.4)} height={2 * CROWN.headHalfH + 0.6} rx={1.5} fill="#000" fillOpacity={0.18} />
        <rect className="bio-clock__crown-stem" x={CROWN.stemX0} y={f(100 - CROWN.stemHalfH)} width={CROWN.stemX1 - CROWN.stemX0} height={2 * CROWN.stemHalfH} fill={`url(#bc-crown-stem-${uid})`} />
        <rect className="bio-clock__crown-head" x={CROWN.headX0} y={f(top)} width={f(headW)} height={2 * CROWN.headHalfH} rx={1.3} fill={`url(#bc-crown-metal-${uid})`} />
        <line className="bio-clock__crown-seam" x1={f(CROWN.stemX1)} y1={f(100 - CROWN.stemHalfH)} x2={f(CROWN.stemX1)} y2={f(100 + CROWN.stemHalfH)} stroke="#d9b45f" strokeWidth={0.6} />
        <g className="bio-clock__crown-knurl" data-grooves={KNURL_GROOVES} fill="none">
          <path className="bio-clock__crown-knurl-cut" d={CROWN_KNURL} stroke="#1d1812" strokeOpacity={0.5} strokeWidth={0.3} />
          <path className="bio-clock__crown-knurl-lip" d={CROWN_KNURL} stroke="#fff" strokeOpacity={0.28} strokeWidth={0.22} transform="translate(0 0.38)" />
        </g>
        <g className="bio-clock__crown-strip-glow" fill="none" stroke="#ffe9b0">
          <rect x={f(stripX - 0.9)} y={f(top + 1 - 0.9)} width={f(CROWN.stripW + 1.8)} height={f(stripH + 1.8)} rx={1.5} strokeWidth={1.2} strokeOpacity={0.16} />
          <rect x={f(stripX - 0.4)} y={f(top + 1 - 0.4)} width={f(CROWN.stripW + 0.8)} height={f(stripH + 0.8)} rx={1} strokeWidth={0.7} strokeOpacity={0.3} />
        </g>
        <rect className="bio-clock__crown-strip" x={f(stripX)} y={f(top + 1)} width={f(CROWN.stripW)} height={f(stripH)} rx={0.6} fill={`url(#bc-crown-strip-${uid})`} />
        {/* the smooth band over the middle third: thin engraved edges (a dark cut and a light lip), small carved sun-ray ticks, the moonlight seam */}
        <rect className="bio-clock__crown-band" x={CROWN.headX0} y={f(100 - CROWN_BAND.halfH)} width={f(bandW)} height={f(2 * CROWN_BAND.halfH)} fill={`url(#bc-crown-band-${uid})`} />
        {[-1, 1].map((sgn) => (
          <line key={sgn} className="bio-clock__crown-band-edge" x1={CROWN.headX0} y1={f(100 + sgn * CROWN_BAND.halfH)} x2={f(CROWN.headX0 + bandW)} y2={f(100 + sgn * CROWN_BAND.halfH)} stroke="#1d1812" strokeOpacity={0.62} strokeWidth={0.3} />
        ))}
        <path className="bio-clock__crown-band-lip" d={`M${CROWN.headX0} ${f(100 - CROWN_BAND.halfH + 0.32)} L${f(CROWN.headX0 + bandW)} ${f(100 - CROWN_BAND.halfH + 0.32)} M${CROWN.headX0} ${f(100 + CROWN_BAND.halfH + 0.32)} L${f(CROWN.headX0 + bandW)} ${f(100 + CROWN_BAND.halfH + 0.32)}`} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={0.2} />
        <g className="bio-clock__crown-marks" fill="none">
          <path d={CROWN_MARKS} stroke="#1d1812" strokeOpacity={0.6} strokeWidth={0.26} strokeLinecap="round" />
        </g>
        <g className="bio-clock__crown-moonseam" fill="none" strokeLinecap="round">
          <line x1={f(100 + MOON_SEAM.rimR)} y1={C} x2={f(CROWN.headX0 + bandW - 0.2)} y2={C} stroke={MOON_SEAM.glow} strokeOpacity={MOON_SEAM.glowOpacity[1]} strokeWidth={1.5} />
          <line className="bio-clock__crown-seam-link" x1={f(100 + MOON_SEAM.rimR)} y1={C} x2={CROWN.headX0} y2={C} stroke={MOON_SEAM.core} strokeOpacity={MOON_SEAM.coreOpacity} strokeWidth={0.45} />
          <line x1={CROWN.headX0} y1={C} x2={f(CROWN.headX0 + bandW - 0.2)} y2={C} stroke={MOON_SEAM.core} strokeOpacity={MOON_SEAM.coreOpacity} strokeWidth={0.45} />
        </g>
        <g className="bio-clock__crown-moonstone">
          <circle cx={f(CROWN.headX1 - 1)} cy={C} r={4.2} fill={`url(#bc-moonstone-glow-${uid})`} fillOpacity={0.5} />
          <ellipse className="bio-clock__crown-moonstone-body" cx={f(CROWN.headX1 - 1)} cy={C} rx={1.15} ry={2.6} fill={`url(#bc-moonstone-${uid})`} stroke="#6d6557" strokeWidth={0.25} />
          <ellipse className="bio-clock__crown-moonstone-highlight" cx={f(CROWN.headX1 - 1.35)} cy={f(C - 1.1)} rx={0.32} ry={0.85} fill="#fff" fillOpacity={0.85} />
        </g>
      </g>

      {onCycle && (
        <rect className="bio-clock__crown-hit" x={CROWN.stemX0} y={f(100 - hitUnitsH / 2)} width={f(hitUnitsW)} height={f(hitUnitsH)} fill="transparent" />
      )}
      <rect className="bio-clock__crown-focus" x={f(CROWN.stemX0 - 1.2)} y={f(top - 1.6)} width={f(CROWN.headX1 - CROWN.stemX0 + 2.4)} height={2 * CROWN.headHalfH + 3.2} rx={2.4} fill="none" stroke="rgb(217, 209, 180)" strokeWidth={1.2} />
    </svg>
  );
  if (!onCycle) return <div className="bio-clock__crown" aria-hidden="true">{svg}</div>;
  return (
    <button
      type="button"
      className="bio-clock__crown"
      data-crown=""
      aria-label={label}
      onPointerDown={(e: PointerEvent<HTMLElement>) => {
        dragged.current = false;
        gesture.current = { lastY: e.clientY, travel: 0, steps: 0 };
        setPressed(true);
        try {
          (e.target as Element).setPointerCapture?.(e.pointerId); // keep the swipe when the finger leaves the crown
        } catch {
          /* no capture: the swipe ends at the crown's edge */
        }
      }}
      onPointerMove={(e: PointerEvent<HTMLElement>) => {
        const g = gesture.current;
        if (!g) return;
        g.travel += Math.abs(e.clientY - g.lastY); // up or down: turning the crown either way is a step
        g.lastY = e.clientY;
        const due = Math.floor(g.travel / CROWN.dragStepPx);
        while (g.steps < due) {
          g.steps += 1;
          dragged.current = true;
          step();
        }
      }}
      onPointerUp={() => { gesture.current = null; setPressed(false); }}
      onPointerCancel={() => { gesture.current = null; setPressed(false); }}
      onClick={(e) => {
        e.stopPropagation(); // never the dial's tap, never the stage's «tap outside»
        // a click that ends a swipe has already stepped; a keyboard click (detail 0) always steps
        if (dragged.current && e.detail > 0) {
          dragged.current = false;
          return;
        }
        step();
      }}
    >
      {svg}
    </button>
  );
};

export interface BiologicClockFaceProps {
  cycles: AllCyclesV2;
  /** The instant the cycles were computed for; the lived part of the Week, the Moon and the Year come from it. */
  nowMs: number;
  /** "YYYY-MM-DD", or null: the Year ring is then an empty neutral track (a guest has no year to light). */
  birthday: string | null;
  /** The birthday is still being read: draw the empty Year track without prompting. */
  birthdayLoading?: boolean;
  /** `inline`: the dial sits in the flow. `card`: the dial sits at the end of its row, over what is behind it (the village map). */
  placement?: "inline" | "card";
  /** A signed-in player with no birthday: a tap or Enter on the dial opens the birthday prompt (the connected clock passes the opener). Otherwise the dial is static. */
  onAskBirthday?: () => void;
  /**
   * The dial's size: a number is pixels, a string is any CSS length (`min(92vw, 92dvh)`). Sets `--bc-size` on the clock; without it the
   * stylesheet size applies (300 px, 340 px on a phone).
   */
  size?: number | string;
  className?: string;
  /** The clay finish; Moonlit by default. */
  finish?: Finish;
  /** Tap or swipe on the crown → the next finish (the light flows to the next socket). Without it the crown is a picture, not a control. */
  onCycleFinish?: () => void;
}

/** Where the door under the dial leads: the full Equilibrium section. */
export const EQUILIBRIUM_HREF = "/build/equilibrium";

/** `size` as a CSS length: a bare number is pixels. */
export const clockSizeValue = (size: number | string): string => (typeof size === "number" ? `${size}px` : size);

/**
 * The clay disc of one finish and its carved word ring (both pre-rendered images, decoration only). The tile is the 200-unit dial with the
 * Moon and Week grooves baked in (`--bc-k` scales it, so in view 3 it sits in the middle of a wider disc of plain clay of the same colour;
 * the Day groove drawn over its edge hides the seam).
 */
const ClayLayer = ({ finish, brightness, className, part }: { finish: Finish; brightness: number; className?: string; part: "disc" | "word" }) => {
  const style = FINISH_STYLE[finish];
  // The word ring is its own layer ABOVE the dial's SVG (z 4, spec «Finish fixes after the live check» item 3): the lit moon segment is drawn
  // in the SVG, and under it the letters lost their contrast on the cream light. Same box, same image: position, size and shapes are unchanged.
  if (part === "word") {
    return (
      <div className={`bio-clock__layer bio-clock__layer--word${className ? ` ${className}` : ""}`} data-clay-word={finish} aria-hidden="true">
        <img className="bio-clock__word-ring" src={CLAY(style.word)} alt="" draggable={false} decoding="async" />
      </div>
    );
  }
  return (
    <div className={`bio-clock__layer${className ? ` ${className}` : ""}`} data-clay={finish} aria-hidden="true">
      <div
        className="bio-clock__disc"
        style={{ backgroundColor: style.base, filter: brightness < 1 ? `brightness(${brightness.toFixed(3)})` : undefined }}
      >
        <div className="bio-clock__tile" style={{ backgroundImage: `url(${CLAY(style.tile)})` }} />
      </div>
    </div>
  );
};

/** Only the active finish's images load. On a change the old finish stays for 200 ms under the new one, which fades in (CSS; none with reduced motion). */
const ClayLayers = ({ finish, brightness, part }: { finish: Finish; brightness: number; part: "disc" | "word" }) => {
  const [leaving, setLeaving] = useState<Finish | null>(null);
  const last = useRef(finish);
  useEffect(() => {
    if (last.current === finish) return;
    setLeaving(last.current);
    last.current = finish;
    const id = window.setTimeout(() => setLeaving(null), 220);
    return () => window.clearTimeout(id);
  }, [finish]);
  return (
    <>
      {leaving && <ClayLayer key={`out-${leaving}`} finish={leaving} brightness={brightness} className="is-leaving" part={part} />}
      <ClayLayer key={finish} finish={finish} brightness={brightness} className={leaving ? "is-entering" : undefined} part={part} />
    </>
  );
};

/** The width of an element in px, kept current by a ResizeObserver; `initial` until it is measured (and on the server). */
const useElementWidth = (ref: RefObject<HTMLElement>, initial: number): number => {
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setWidth(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return width;
};

/**
 * The widest a centre line may run: the chord of the clear circle (inside the Week ring) at the line's far edge, so the text never
 * touches the ring or its planets. `line` is the line's centre in % of the dial diameter, `font` its size in viewBox units.
 */
export const centreWidth = (line: number, font: number): number => {
  const dy = Math.abs(line) * 200 + font * 0.33;
  return Math.max(20, 2 * Math.sqrt(Math.max(0, CENTRE_CLEAR_R * CENTRE_CLEAR_R - dy * dy)) - 2);
};
/** The most a line is squeezed sideways to fit (a longer word runs on rather than becoming unreadable). */
const CENTRE_SQUEEZE_MIN = 0.74;

/**
 * One centre line, centred on the dial's vertical axis. The font size is 5% of the dial and never under 12 px (set by the caller).
 * A word wider than the clear space inside the Week ring is squeezed sideways to fit (`textLength`, measured in the browser once the
 * font is loaded), never made smaller, so no centre text touches a ring or an orb. The trailing space is collapsed by SVG and never
 * drawn: it gives the dial's visible text word breaks («full moon harvesting …») so axe's label-in-name check (WCAG 2.5.3) finds
 * it inside the dial's accessible name (#460).
 */
const CentreText = ({
  y, text, colour, fontSize, maxWidth, line, bold = false,
}: { y: number; text: string; colour: string; fontSize: number; maxWidth: number; line: string; bold?: boolean }) => {
  const ref = useRef<SVGTextElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof el.getComputedTextLength !== "function") return;
    const fit = () => {
      el.removeAttribute("textLength");
      el.removeAttribute("lengthAdjust");
      const natural = el.getComputedTextLength();
      if (natural > maxWidth) {
        el.setAttribute("textLength", String(Math.max(natural * CENTRE_SQUEEZE_MIN, maxWidth).toFixed(2)));
        el.setAttribute("lengthAdjust", "spacingAndGlyphs");
      }
    };
    fit();
    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    void fonts?.ready.then(fit);
    fonts?.addEventListener?.("loadingdone", fit);
    return () => fonts?.removeEventListener?.("loadingdone", fit);
  }, [text, fontSize, maxWidth, bold]);
  return (
    <text
      ref={ref}
      className={`bio-clock__word ${bold ? "bio-clock__word--energy" : "bio-clock__word--name"}`}
      data-centre-line={line}
      x={C}
      y={f(y)}
      dy="0.34em"
      textAnchor="middle"
      style={{ fontSize: `${f(fontSize)}px`, fill: colour }}
    >
      {`${text} `}
    </text>
  );
};

export const BiologicClockFace = ({
  cycles, nowMs, birthday, birthdayLoading = false, placement = "inline", onAskBirthday, size, className,
  finish = DEFAULT_FINISH, onCycleFinish,
}: BiologicClockFaceProps) => {
  const { t, i18n } = useTranslation();
  const fmt = makeFmt(t);
  const uid = useId().replace(/:/g, "");

  const { dayOfWeek } = cycles;
  // The ONE moon: read here, from `nowMs`, by the one engine call. Whatever snapshot the caller cached, the dial never shows another phase.
  const lunar = getLunarState(nowMs);
  const stageRef = useRef<HTMLDivElement>(null);
  // L-12 (§0): what is lit is what has PASSED. The Year from the birthday (null for a guest), the Week from Monday 00:00 local, the Moon from Intending.
  const yearLived = yearLivedTurn(nowMs, birthday);
  const hasBirthday = yearLived !== null;
  // The centre words are 5% of the dial and never under 12 px: viewBox units per px follow the dial's real width
  const dialPx = useElementWidth(stageRef, typeof size === "number" ? size : 200);
  const unitPx = dialPx / 200; // one viewBox unit, in px
  const centreFont = Math.max(CENTRE_FONT_RATIO * 200, (CENTRE_FONT_MIN_PX * 200) / dialPx);
  const centreMax = (line: number) => centreWidth(line, centreFont);
  const rose = useMemo(() => guillocheRose(unitPx), [unitPx]);

  const moonNow = lunar.segmentIndex; // the engine's index (New Moon = 0): the key of words, colours and icons
  const moonPos = moonDisplayPosition(moonNow); // where it sits on the ring: Fading Half (phase 1) = 0, at 12 o'clock
  const moonElongation = elongationFromProgress(lunar.progress); // the true Sun–Moon angle: the current moon's picture is drawn from it
  const weekNow = dayOfWeek.segmentIndex;
  const moonP = lunar.progress; // elongation / 360: the lit part of the sky, moonlight and the sheen
  const moonLit = inlayLit(8, moonDisplayTurn(moonP)); // the same instant on the rotated ring (= `moonLivedTurn`): Fading Half whole when past, and so on
  const weekLit = inlayLit(7, weekLivedTurn(nowMs)); // Monday 00:00 is 0: the days lived whole, today by the fraction, the rest 0
  const seasonNow = Math.min(3, Math.floor((yearLived ?? 0) * 4));
  const yearHalo = YEAR_BIRTHDAY_GLOW(birthday && hasBirthday ? daysSinceBirthday(birthday, nowMs) : null); // the birthday and the 2 days after glow wider

  // ── Words ──
  const weekDay = (i: number) => PLANETARY_DAYS[mod(i, 7)];
  const season = (i: number) => SOLAR_HOLONIC[SOLAR_HOLONIC_ORDER[mod(i, 4)]];
  // #562 item 10: the engine's words are English; the phase and weekday names and the two centre words
  // read in the player's language (the moon name is main's `moonPhaseName`; the weekday is the
  // browser's own; the two words are `village.clock.moonWord.<i>` / `dayWord.<i>`, English where missing).
  const dayName = (() => {
    const lang = i18n?.language;
    if (!lang || lang.startsWith("en")) return dayOfWeek.day.name;
    try {
      // 2024-01-01 is a Monday: Monday = 1 … Sunday = 7, the engine's `dayOfWeek`.
      return new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, dayOfWeek.day.dayOfWeek)));
    } catch {
      return dayOfWeek.day.name;
    }
  })();
  const moonWord = String(t(`village.clock.moonWord.${lunar.segmentIndex}`, { defaultValue: phaseWord(lunar.phase.energy) }));
  // The decided week words (Monday Envisioning … Sunday Renewal) for any weekday index: the centre, the card and its «before … / next …»
  // line all read the same table, so one day never has two names (issue #626).
  const dayWordAt = (i: number) => String(t(`village.clock.dayWord.${mod(i, 7)}`, { defaultValue: phaseWord(weekDay(i).energy) }));
  const dayWord = dayWordAt(dayOfWeek.segmentIndex);
  const moonName = moonPhaseName(lunar.phase.name, t);

  // ── Centre words v8: the name regular and the energy bold, four lines, the size of 5% of the dial and never under 12 px ──
  const weekColour = WEEK_COLOURS[weekNow]; // tracks and glows: the pure chakra colour
  const style = FINISH_STYLE[finish];
  const moonInk = style.ink;
  const dayInk = dayWordColour(finish, weekNow);
  const hour = new Date(nowMs).getHours() + new Date(nowMs).getMinutes() / 60;
  const light = moonlight(moonIllumination(moonP), moonIsUp(moonP, hour), style.dim);

  // «Almost Full, Prepping, Saturday, Structure»: commas, so a screen reader pauses between the four words
  const summary = [moonName, moonWord, dayName, dayWord].join(", ");
  const yearName = hasBirthday ? season(seasonNow).name : "";
  const yearInvite = fmt("village.clock.yearEmpty", "Add your birthday to see your year");
  const yearAddress = fmt("village.clock.yearFrom", "Your year, from your birthday");

  // The dial is a control only for a signed-in player with no birthday yet: a tap opens the birthday prompt. Otherwise it is a static group (no view toggle, L-11).
  const askBirthday = !hasBirthday && !birthdayLoading ? onAskBirthday : undefined;
  const onKeyDown = askBirthday
    ? (e: KeyboardEvent<SVGSVGElement>) => {
        if (isActivationKey(e.key)) {
          e.preventDefault();
          askBirthday();
        }
      }
    : undefined;

  // ── Ring grammar (L-12): the part lived is lit, the future is dark, now = the large symbol (the current segment splits at now) ──
  // i is a ring position (0 = Fading Half at the top): lived before now, ahead after
  const moonSeg = (i: number) => (i === moonPos ? "now" : i < moonPos ? "lived" : "ahead");
  const weekSeg = (i: number) => (i === weekNow ? "today" : i < weekNow ? "lived" : "ahead");
  const seasonSeg = (q: number) => (q === seasonNow ? "now" : q < seasonNow ? "lived" : "ahead");

  // Where the moons and planets sit: the rings' thin lines are cut out under these discs (a mask on the ring groups), so a dimmed lived
  // disc shows clay through it, never a line (issue #614, item 7). Saturn's disc is small inside its rings: the cut is a little wider.
  const discs: Disc[] = [
    ...Array.from({ length: 8 }, (_, i) => {
      const isNow = i === moonPos;
      const [x, y] = polar(isNow ? RING.moon - MOON_NOW_INWARD : RING.moon, (i + 0.5) / 8);
      return { x, y, r: isNow ? MOON_R_NOW : MOON_R };
    }),
    ...PLANETARY_DAYS.map((d, i) => {
      const [x, y] = polar(RING.week, (i + 0.5) / 7);
      const r = i === weekNow ? PLANET_R_NOW : PLANET_R;
      return { x, y, r: d.planet === "Saturn" ? r * 1.3 : r };
    }),
  ];
  const discMask = `url(#bc-disc-cut-${uid})`;

  return (
    <div
      className={`bio-clock bio-clock--${placement}${className ? ` ${className}` : ""}`}
      style={size === undefined ? undefined : ({ "--bc-size": clockSizeValue(size) } as CSSProperties)}
    >
      <div className="bio-clock__watch">
      <div
        className="bio-clock__stage"
        ref={stageRef}
        data-finish={finish}
      >
        {/* The clay: one tile per finish clipped to the disc, moonlit by CSS brightness; the carved word ring on it. Decoration only. */}
        <ClayLayers finish={finish} brightness={light.brightness} part="disc" />
        <div className="bio-clock__glints" style={{ backgroundImage: `url(${CLAY("clay-glints.webp")})`, opacity: light.glints }} aria-hidden="true" />
        <div className="bio-clock__sheen" style={{ backgroundImage: light.sheen }} aria-hidden="true" />
        {finish === "moonlit" && <div className="bio-clock__plate" aria-hidden="true" />}
      <svg
        className={`bio-clock__dial${askBirthday ? " is-tappable" : ""}`}
        viewBox="0 0 200 200"
        role={askBirthday ? "button" : "group"}
        tabIndex={0}
        aria-label={askBirthday ? `${summary}. ${yearInvite}` : summary}
        data-moon={moonNow}
        data-moon-pos={moonPos}
        data-day={weekNow}
        onClick={askBirthday}
        onKeyDown={onKeyDown}
      >
        <defs>
          <radialGradient id={`bc-glow-moon-${uid}`}>
            <stop offset="35%" stopColor={MOON_GLOW} stopOpacity="0.55" />
            <stop offset="100%" stopColor={MOON_GLOW} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bc-glow-week-${uid}`}>
            <stop offset="35%" stopColor={weekColour} stopOpacity="0.7" />
            <stop offset="100%" stopColor={weekColour} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bc-glow-sun-${uid}`}>
            <stop offset="55%" stopColor={SUN_GLOW} stopOpacity="0.5" />
            <stop offset="100%" stopColor={SUN_GLOW} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bc-year-halo-${uid}`}>
            <stop offset="30%" stopColor="#ffa43c" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#ffa43c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bc-year-dot-${uid}`} cx="0.4" cy="0.35" r="0.75">
            <stop offset="0%" stopColor="#ffc27a" />
            <stop offset="100%" stopColor="#ee7f22" />
          </radialGradient>
          <clipPath id={`bc-sun-clip-${uid}`} clipPathUnits="objectBoundingBox">
            <circle cx="0.5" cy="0.5" r={SUN_DISC / 2} />
          </clipPath>
          <mask id={`bc-disc-cut-${uid}`} maskUnits="userSpaceOnUse" x={-10} y={-10} width={220} height={220}>
            <rect x={-10} y={-10} width={220} height={220} fill="#fff" />
            {discs.map((d, i) => <circle key={i} cx={f(d.x)} cy={f(d.y)} r={f(d.r)} fill="#000" />)}
          </mask>
        </defs>

        {/* ── The carved Moon and Week channels: vector arcs in the plain clay, under every ring ── */}
        <ClayGrooves ink={style.groove} uid={uid} />

        {/* ── Ancient-futurist finish (static): the moonlight seam as one thin ring just inside the outer rim, and the guilloché on the centre plate ── */}
        <g className="bio-clock__rim-seam" fill="none" aria-hidden="true">
          {MOON_SEAM.glowW.map((w, i) => (
            <circle key={w} cx={C} cy={C} r={MOON_SEAM.rimR} stroke={MOON_SEAM.glow} strokeOpacity={MOON_SEAM.glowOpacity[i]} strokeWidth={w} />
          ))}
          <circle cx={C} cy={C} r={MOON_SEAM.rimR} stroke={MOON_SEAM.core} strokeOpacity={MOON_SEAM.coreOpacity} strokeWidth={MOON_SEAM.coreW} />
        </g>
        <g className="bio-clock__guilloche" data-pitch-px={GUILLOCHE.pitchPx} fill="none" stroke={GUILLOCHE.ink[finish]} strokeOpacity={GUILLOCHE.opacity} strokeWidth={rose.width} aria-hidden="true">
          {rose.rings.map((d, i) => <path key={i} d={d} />)}
        </g>

        {/* ── Year (L-15): the outer cycle, a thin track on the rim, lit from the birthday at 12 clockwise to now (the part lived) ── */}
        <YearRing
          lived={yearLived}
          halo={yearHalo}
          uid={uid}
          title={birthdayLoading ? undefined : hasBirthday ? `${yearAddress}: ${yearName}` : onAskBirthday ? yearInvite : yearAddress}
        />

        {/* ── Moon: 8 segments (Fading Half, phase 1, at the top, clockwise to Past Full), each as bright as the phase is lit.
            Issue #656, L-12, L-13: only what has PASSED is lit (12 o'clock up to now), about 25% brighter than the picture; everything ahead of now is dark. ── */}
        <g className="bio-clock__ring" data-ring="moon" mask={discMask}>
          <title>{moonName}</title>
          {Array.from({ length: 8 }, (_, i) => {
            const phase = moonAstronomicalIndex(i); // the engine's phase at this ring position (colour, brightness)
            return (
              <RingSegment
                key={`arc-${i}`}
                gid={`bc-flow-moon-${uid}-${i}`}
                r={RING.moon}
                a0={i / 8 + SEG_GAP}
                a1={(i + 1) / 8 - SEG_GAP}
                lit={moonLit[i]}
                colour={MOON_LIVED_COLOURS[phase]}
                prev={MOON_LIVED_COLOURS[mod(phase - 1, 8)]}
                next={MOON_LIVED_COLOURS[mod(phase + 1, 8)]}
                seed={10 + i}
                className="bio-clock__arc"
                data={{ "data-moon-arc": i, "data-moon-phase": phase, "data-moon-light": moonSegmentLight(i, moonPos) }}
              />
            );
          })}
        </g>

        {/* ── Week: 7 days (Monday 00:00 at the top), chakra colours, the same grammar as the Moon (L-12): the days lived are lit, the rest dark ── */}
        <g className="bio-clock__ring" data-ring="week" mask={discMask}>
          <title>{`${dayName}, ${dayOfWeek.day.planet}`}</title>
          {PLANETARY_DAYS.map((d, i) => (
            <RingSegment
              key={`seg-${d.name}`}
              gid={`bc-flow-week-${uid}-${i}`}
              r={RING.week}
              a0={i / 7 + SEG_GAP}
              a1={(i + 1) / 7 - SEG_GAP}
              lit={weekLit[i]}
              colour={WEEK_INLAY_COLOURS[i]}
              prev={WEEK_INLAY_COLOURS[mod(i - 1, 7)]}
              next={WEEK_INLAY_COLOURS[mod(i + 1, 7)]}
              seed={20 + i}
              className={`bio-clock__seg is-${weekSeg(i)}`}
              data={{ "data-week-track": i }}
            />
          ))}
        </g>

        {/* ── Symbols, above the carved word ring: small moons and planets on their segments, the current ones large with a glow ── */}
        <g className="bio-clock__symbols" data-ring="symbols">
          {Array.from({ length: 8 }, (_, i) => {
            const isNow = i === moonPos;
            const phase = moonAstronomicalIndex(i);
            const [x, y] = polar(isNow ? RING.moon - MOON_NOW_INWARD : RING.moon, (i + 0.5) / 8);
            return (
              <g key={i} data-moon-segment={i} data-moon-phase={phase} className={`bio-clock__moon is-${moonSeg(i)}`}>
                {isNow && <circle cx={f(x)} cy={f(y)} r={MOON_R_NOW} fill={`url(#bc-glow-moon-${uid})`} />}
                <MoonAt x={x} y={y} r={isNow ? MOON_R_NOW : MOON_R} phaseIndex={phase} elongationDeg={isNow ? moonElongation : undefined} />
              </g>
            );
          })}
          {PLANETARY_DAYS.map((d, i) => {
            const [x, y] = polar(RING.week, (i + 0.5) / 7);
            const isToday = i === weekNow;
            return (
              <g key={d.name} data-week-segment={i} className={`bio-clock__planet is-${weekSeg(i)}`}>
                {isToday && <circle cx={f(x)} cy={f(y)} r={PLANET_R_NOW * 1.7} fill={`url(#bc-glow-week-${uid})`} />}
                <PlanetAt x={x} y={y} r={isToday ? PLANET_R_NOW : PLANET_R} planet={d.planet} uid={uid} />
              </g>
            );
          })}
        </g>

        {/* ── Centre v8 (Philosopher): moon name (regular), moon energy (bold), [emblem], day name (regular), day energy (bold) ── */}
        <g data-ring="centre" className="bio-clock__centre" aria-hidden="true">
          <CentreText y={C + CENTRE_LINES[0] * 200} text={moonName} colour={moonInk} fontSize={centreFont} maxWidth={centreMax(CENTRE_LINES[0])} line="moon-name" />
          <CentreText y={C + CENTRE_LINES[1] * 200} text={moonWord} colour={moonInk} fontSize={centreFont} maxWidth={centreMax(CENTRE_LINES[1])} line="moon-word" bold />
          <CentreText y={C + CENTRE_LINES[2] * 200} text={dayName} colour={dayInk} fontSize={centreFont} maxWidth={centreMax(CENTRE_LINES[2])} line="day-name" />
          <CentreText y={C + CENTRE_LINES[3] * 200} text={dayWord} colour={dayInk} fontSize={centreFont} maxWidth={centreMax(CENTRE_LINES[3])} line="day-word" bold />
        </g>

      </svg>
        {/* The word ring, above the dial's SVG so the lit moon segment cannot wash it out (decoration only, no taps) */}
        <ClayLayers finish={finish} brightness={light.brightness} part="word" />
        <img
          className="bio-clock__emblem"
          src={CLAY("emblem-2x.webp")}
          srcSet={`${CLAY("emblem-2x.webp")} 2x, ${CLAY("emblem-3x.webp")} 3x`}
          alt=""
          aria-hidden="true"
          draggable={false}
          decoding="async"
        />
        <FinishCrown
          finish={finish}
          uid={uid}
          hitUnitsW={Math.ceil((CROWN.hitPxW / unitPx) * 100) / 100}
          hitUnitsH={Math.ceil((CROWN.hitPxH / unitPx) * 100) / 100}
          label={fmt("village.clock.finish", "Clock finish: {{name}}. Tap for next", { name: fmt(`village.clock.finishName.${finish}`, style.name) })}
          onCycle={onCycleFinish}
        />
      </div>
      {/* The door: one pill under the dial (a >= 44 px target) to the full Equilibrium section. It replaces the old «+ tap» chip (#652). The dial
          stays the one control for the views; this is a plain link, so it is in the tab order and read as «Open Equilibrium». */}
      <Link to={EQUILIBRIUM_HREF} className="bio-clock__door" data-door>
        {fmt("village.clock.open", "Open Equilibrium →")}
      </Link>
      </div>
    </div>
  );
};

/** The default tick: 5 minutes. The stage asks for one minute. */
export const DEFAULT_TICK_MS = 5 * 60_000;

/** One tick for the day arc and the time left: every `tickMs`, paused on a hidden tab, refreshed on return. */
const useNowTick = (tickMs: number = DEFAULT_TICK_MS): number => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const refresh = () => {
      if (typeof document !== "undefined" && document.hidden) return;
      setNow(Date.now());
    };
    const id = window.setInterval(refresh, tickMs);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [tickMs]);
  return now;
};

/** The current clay finish, remembered across visits (`bioclock-finish`), the same on the village and the profile. One tap → the next. */
const useClockFinish = (): [Finish, () => void] => {
  const [finish, setFinish] = useState<Finish>(() => loadFinish(browserStorage()));
  const cycle = useCallback(() => {
    setFinish((cur) => {
      const next = nextFinish(cur);
      saveFinish(browserStorage(), next);
      return next;
    });
  }, []);
  return [finish, cycle];
};

/** Which mount the clock sits in. It keeps no state of its own any more (the view toggle is gone, L-11): the same clock everywhere. */
export type ClockPlace = "village" | "profile";

/**
 * The connected clock: birthday from the same source Equilibrium uses (`useEquilibriumV2`),
 * cycles from the engine at the tick's `nowMs`. A guest sees the real moon and week and an empty year track.
 * A signed-in player with no birthday can tap the dial to get Equilibrium's BirthdayPrompt (the Year ring needs it).
 */
export const BiologicClock = ({
  className, placement, size, tickMs,
}: {
  className?: string;
  placement?: "inline" | "card";
  /** The mount (village or profile). Accepted so every place passes the same props; the clock behaves the same in all of them. */
  place?: ClockPlace;
  /** The dial's width (number = px, string = CSS length). See `BiologicClockFaceProps.size`. */
  size?: number | string;
  /** How often the lived parts refresh. Default 5 minutes; the iPad stage passes one minute. */
  tickMs?: number;
}) => {
  const { birthday, loading, user, refresh } = useEquilibriumV2();
  // One clock for everything on the dial: the tick. (`useCycles` re-stamps only when a cycle changes, hours apart, so the dial
  // used to mix a stale snapshot with a fresh tick; issue #653.) The cycles are computed from that same instant.
  const tick = useNowTick(tickMs);
  const cycles = useMemo(() => getAllCyclesV2(tick, birthday ?? undefined), [tick, birthday]);
  const [finish, cycleFinish] = useClockFinish();
  const [asking, setAsking] = useState(false);

  const needsBirthday = asking && !loading && !birthday && !!user;
  return (
    <>
      <BiologicClockFace
        cycles={cycles}
        nowMs={tick}
        birthday={birthday}
        birthdayLoading={loading && !birthday}
        placement={placement}
        onAskBirthday={user ? () => setAsking(true) : undefined}
        size={size}
        className={className}
        finish={finish}
        onCycleFinish={cycleFinish}
      />
      {needsBirthday && (
        <BirthdayPrompt
          birthday={birthday}
          loading={loading}
          userId={user?.id ?? null}
          onSaved={() => { setAsking(false); void refresh(); }}
          onDismiss={() => setAsking(false)}
          fullViewport
        />
      )}
    </>
  );
};

export default BiologicClock;
