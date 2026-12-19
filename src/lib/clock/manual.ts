/**
 * The clock manual's numbers (docs/specs/equilibrium/clock/README.md, v1.0, §4–§7), in one place.
 *
 * This file is the single config of the clock (manual §14, item 3): `BiologicClock` and the clock tests import from here, and nothing
 * else in `src/` may hold a radius, a width, a colour, an illumination mix, a Year stop or a crown light offset of the dial. A look
 * change edits the manual and this file in the same PR and carries the label `hold` (CLAUDE.md, «Clock»).
 *
 * Every block names the manual line it carries (`K-…`). No imports: the e2e suite reads this file too.
 */

// ── K-GEO-1: rings (200-unit viewBox, centre 100,100) ──
/** Moon ring r 84, Week ring r 56. */
export const RING = { moon: 84, week: 56 } as const;
/** Ring width = 15 × r / 84: Moon 15, Week 10. */
export const MOON_STROKE = 15;
export const ringStroke = (r: number): number => (MOON_STROKE * r) / RING.moon;
/** The clay disc is dial-sized in every view (view 3 adds padding round it for the Day and Year rings). */
export const DISC_R = 100;

// ── K-GEO-2: segments ──
/** Moon 8, Week 7; half a gap, in turns, at each end of every segment (~1.4°). */
export const SEGMENTS = { moon: 8, week: 7 } as const;
export const SEG_GAP = 0.004;
/** Each segment end is hand-cut by a stable ± this many degrees. */
export const CUT_JITTER_DEG = 0.1;

// ── K-GEO-3: inlay channel ──
export const INLAY = {
  /** Groove (channel) = ring width + 1.6. */
  groovePad: 1.6,
  /** Inlay band = 80% of the ring width. */
  share: 0.8,
  /** Urushi hairline = band + 1.6. */
  urushiExtra: 1.6,
  /** Core = 30% of the band. */
  coreShare: 0.3,
  /** Bevel glint 0.7 on the outer edge, shade 0.9 on the inner edge. */
  glintW: 0.7,
  shadeW: 0.9,
  /** The lived wire: 12% of the ring width, at least 1.1 (K-GRM-2). */
  wireShare: 0.12,
  wireMin: 1.1,
} as const;

// ── K-GEO-4: moons and planets ──
export const ORBS = {
  moonNow: 11, moonNowInward: 1.5, moon: 6, planetNow: 11, planet: 5.5, saturnScale: 1.7,
  /** The Sun PNG: the disc is ~88% of the square image, black bars around. */
  sunDisc: 0.88,
} as const;

// ── K-GEO-5: word ring ЭКВИЛИБРИУМ ──
export const WORD_RING = { r: 68.8, letter: 8.2, tracking: 0.3, startUnits: 3.2 } as const;

// ── K-GEO-6: centre ──
/** The emblem is 26/200 of the dial, at the exact centre. */
export const EMBLEM_RATIO = 26 / 200;
/** Four lowercase lines at −15.5%, −10%, +10%, +15.5% of the dial; font 5% of the dial (never under 12 px: K-ONE-2b). */
export const CENTRE_LINES = [-0.155, -0.1, 0.1, 0.155] as const;
export const CENTRE_FONT_RATIO = 0.05;
export const CENTRE_FONT_MIN_PX = 12;
/** K-ONE-2b: a centre line may run this wide at most, inside the Week ring (r 56 − 5) less a margin; longer words are squeezed sideways, down to this share. */
export const CENTRE_CLEAR_R = 50;
export const CENTRE_SQUEEZE_MIN = 0.74;

// ── K-GEO-7: Year and Day rings outside the dial ──
/** Day r 108, Year r 121, stroke 3; the viewBox grows by 38 on each side so Moon and Week keep their size. */
export const PLASMA = { day: 108, year: 121, width: 3 } as const;
export const PAD_EXPANDED = 38;
/** The glow is wider strokes stacked under the core (× the width) with these opacities. */
export const GLOW_WIDTHS = [4.2, 2.8, 1.8] as const;
export const GLOW_OPACITY = [0.07, 0.11, 0.2] as const;
/** K-YR-4: lived 62%. */
export const LIVED_OPACITY = 0.62;
/** Under every section a night hairline wider than the core by this much, so the ring reads on any page. */
export const PLASMA_UNDER_EXTRA = 1.4;
export const PLASMA_UNDER_OPACITY = 0.45;
export const NIGHT = "#070b16";

// ── K-GEO-8: crown at 3 o'clock, three lights beside it ──
/** The lights sit on the rim's centre line (`pointR`) at y = 100 − 6.4, 100, 100 + 6.4 (`pointDy`). */
const POINT_R = 95.75;
const POINT_DY = 6.4;
const POINT_STEP_DEG = (Math.asin(POINT_DY / POINT_R) * 180) / Math.PI;
export const CROWN = {
  pointR: POINT_R, pointDy: POINT_DY, firstDeg: -POINT_STEP_DEG, stepDeg: POINT_STEP_DEG, socketR: 2.3, travelMs: 350,
  stemX0: 200, stemX1: 202, stemHalfH: 5.5,
  headX0: 202, headX1: 207.6, headHalfH: 9, stripW: 1.2,
  /** K-CTL-2 / K-ONE-2d: the hit area is a fixed 44 × 64 px whatever the dial size. */
  hitPxW: 44, hitPxH: 64, dragStepPx: 18,
} as const;
/** The crown's smooth electrum middle band (K-MAT-6): a third of the head's height. */
export const CROWN_BAND = { halfH: CROWN.headHalfH / 3 } as const;

// ── K-GRM-3 / K-GRM-4: what the segments are made of ──
export const MOON_DARK = "#343640"; // a new moon
export const MOON_LIT = "#fff1d6"; // a full moon
/** How lit each phase is, in engine order (New Moon … Fading Crescent): the segment colour is a mix of dark → lit by this. */
export const MOON_ILLUMINATION = [0.03, 0.25, 0.5, 0.8, 1, 0.8, 0.5, 0.25] as const;
/** Chakra colour per weekday, Monday first. */
export const WEEK_COLOURS = ["#5b4fc4", "#c9483c", "#3f84d0", "#9a62d6", "#e48a3c", "#e8c447", "#4fb06e"] as const;
export const MOON_GLOW = "#fff4dc"; // warm white
export const SUN_GLOW = "#ff9a3c";
/** The «Light flow»: the neighbour's colour at each end of a segment's gradient. */
export const FLOW_BLEND = 0.35;

// ── K-YR-2 / K-YR-3 / K-YR-4: Year and Day ──
/** Year colour by position on the ring (0 = birthday at 12 o'clock … 1 = next birthday): [turn, core, glow]. Smooth, never steps. */
export const YEAR_STOPS: ReadonlyArray<readonly [number, string, string]> = [
  [0, "#fff07a", "#ffe04a"],
  [0.25, "#ffd23c", "#ffc21e"],
  [0.5, "#ffb53a", "#ffa01e"],
  [0.75, "#ff9a2a", "#ff8418"],
  [0.875, "#f57a1c", "#e86410"],
  [1, "#e8661a", "#d8540c"],
];
/** Birthday glow by whole days since the birthday: the day itself 2× radius, +60%; the next 2 days 1.5×, +30%; from day 3 normal. */
export const YEAR_BIRTHDAY = { day0: { radius: 2, opacity: 0.6 }, days1to2: { radius: 1.5, opacity: 0.3 }, normal: { radius: 1, opacity: 0 } } as const;
/** Day ring: warm amber rgb 245,160,70 → 214,120,60. */
export const AMBER = "#f5a046";
export const AMBER_DEEP = "#d6783c";
/** K-YR-5: the guest's four neutral sections are silver wire. */
export const WIRE = "#c9ced8";

// ── K-MAT-3 / K-MAT-5 / K-MAT-6 / K-MAT-4: material ──
/** K-MAT-3: moonlight drives the clay: brightness 0.55 + 0.45 × illumination on Moonlit; glints opacity 0.15 + 0.85 × illumination. */
export const MOONLIGHT = { brightnessBase: 0.55, brightnessSwing: 0.45, glintsBase: 0.15, glintsSwing: 0.85 } as const;
/** The urushi black lacquer hairline around an inlay. */
export const URUSHI = "#120f0c";
/**
 * K-MAT-5 (F-5): the outer electrum rim sits at r 98.6–100; the moonlight seam is one thin moon-blue line just inside it, core at about r 97.4,
 * glow weighted inward (the glow strokes are wider on the inside and stay out of the rim), flowing into the crown seam; it never touches the Year ring.
 * Cool light (core #b8cdff, glow #5a78aa) against the warm Year fuel.
 */
export const RIM = { inner: 98.6, outer: 100, ink: "#b9ad93", lip: "#efe6d0", shade: "#4b443a" } as const;
const SEAM_CORE_R = 97.4;
export const MOON_SEAM = {
  core: "#b8cdff", glow: "#5a78aa", stone: "#e6eeff",
  /** The core's radius (inside the rim) and the glow's centre radius for each glow stroke: inward of the core. */
  coreR: SEAM_CORE_R,
  glowR: [97.0, 97.2] as readonly number[],
  coreW: 1.1,
  glowW: [2.2, 1.8] as readonly number[],
  glowOpacity: [0.34, 0.6] as readonly number[],
  coreOpacity: 0.95,
  /** Where the crown's seam line starts on the x axis (the seam's own radius), so the seam runs from the dial over the rim into the crown (K-MAT-5, K-MAT-6). */
  crownLinkFromX: 100 + SEAM_CORE_R,
} as const;
/** K-MAT-4: guilloché rose on the centre plate. */
export const GUILLOCHE = {
  lines: 48, rx: 49.5, ry: 27, width: 0.3, baselineOpacity: 0.11, opacity: 0.45, dim: 0.2,
  /** The dim box round a centre word: a share of the font size above and below the line's centre. */
  boxHalfH: 0.62,
  ink: { wheel: "#2b2620", dry: "#2b2620", moonlit: "#e4dbc6" } as Record<Finish, string>,
} as const;

// ── K-MAT-1 / K-MAT-7: clays ──
export type Finish = "wheel" | "dry" | "moonlit";
export const FINISHES: readonly Finish[] = ["wheel", "dry", "moonlit"];
export const DEFAULT_FINISH: Finish = "moonlit";
export type GrooveInk = { floor: string; shade: string; lip: string };
/**
 * Per finish: its name, the clay tile and the word ring, the ink of the moon words, the luminance of the clay under the words (the day words must beat
 * it by 4.5:1), the tone, whether the moonlight may dim the disc (Moonlit only), the plain clay colour beyond the tile in view 3, the groove colours.
 */
export const FINISH_STYLE: Record<Finish, { name: string; tile: string; word: string; ink: string; bg: number; tone: "light" | "dark"; dim: boolean; base: string; groove: GrooveInk }> = {
  wheel: { name: "Wheel clay", tile: "clay-wheel.webp", word: "wordmark-wheel", ink: "#2b2620", bg: 0.3, tone: "dark", dim: false, base: "#948a81", groove: { floor: "#443c35", shade: "#1f1a15", lip: "#f1e6d4" } },
  dry: { name: "Dry clay", tile: "clay-dry.webp", word: "wordmark-dry", ink: "#2b2620", bg: 0.3, tone: "dark", dim: false, base: "#998f85", groove: { floor: "#4a423a", shade: "#231d17", lip: "#f4eadb" } },
  moonlit: { name: "Moonlit clay", tile: "clay-moonlit.webp", word: "wordmark-moonlit", ink: "#efe9dc", bg: 0.075, tone: "light", dim: true, base: "#505767", groove: { floor: "#1e222d", shade: "#090c14", lip: "#c4d0ee" } },
};

// ── K-RND-1: bitmaps are served at the displayed size × device pixel ratio ──
/** The emblem's source widths (px): drawn 26/200 of the dial, so 26 … 182 CSS px at 1x … 3x. */
export const EMBLEM_SOURCES = [256, 512, 1024] as const;
/** The word ring's source widths (px): drawn as wide as the dial (200 … 1400 CSS px). The first is the file without a suffix. */
export const WORDMARK_SOURCES = [1000, 2048, 4200] as const;

// ── K-YR-6 / K-ONE-2c: labels ──
/** Under this dial size (the 200 px village dial) the Year and Day labels stay hidden. */
export const LABEL_MIN_DIAL_PX = 240;
