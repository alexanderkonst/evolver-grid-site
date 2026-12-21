/**
 * The iPad clock stage on /equilibrium: the pure parts (spec docs/specs/equilibrium/biologic_clock_rings_spec.md,
 * «iPad clock stage on /equilibrium»). The page is `src/pages/ClockStagePage.tsx`.
 */

import type { Finish } from "@/components/game/BiologicClock";

/**
 * Three background pictures around the dial (Clock D, L-2): A moonlit night, B full-moon light, C pearl. One per theme (the clay finish):
 * the crown that changes the dial's finish changes the picture round it. They are drawn on the stage `/equilibrium` and the product
 * `/build/equilibrium` only, never on the Village (its map is the background). Files: `public/assets/equilibrium/stage/`, made by
 * `scripts/bioclock-assets/stage_bg.py` (replaces the CSS gradients of the first version; same colours, same moonlight field).
 */
export type StageBg = "A" | "B" | "C";
export const STAGE_BGS: readonly StageBg[] = ["A", "B", "C"];

/**
 * Which picture goes with which theme. Moonlit (the picture's theme, Sasha's etalon) sits on B, the full-moon light of the etalon picture;
 * Wheel, the potter's beige clay, on the warm pearl C; Dry, the chalky pale clay, on the moonlit night A where its sparkle reads.
 */
export const STAGE_BG_FOR_FINISH: Record<Finish, StageBg> = { moonlit: "B", wheel: "C", dry: "A" };
export const stageBgFor = (finish: Finish): StageBg => STAGE_BG_FOR_FINISH[finish];

const STAGE_BG_DIR = "/assets/equilibrium/stage";
const STAGE_BG_FILE: Record<StageBg, string> = { A: "a", B: "b", C: "c" };
/** Two widths per shape (a `w` srcset): landscape 8:5, portrait 1:2 (a phone held upright). */
export const STAGE_BG_WIDTHS = { land: [1600, 2880], port: [800, 1400] } as const;

const srcSet = (bg: StageBg, shape: "land" | "port"): string =>
  STAGE_BG_WIDTHS[shape].map((w) => `${STAGE_BG_DIR}/stage-${STAGE_BG_FILE[bg]}-${shape}-${w}.webp ${w}w`).join(", ");

/** What `<picture>` needs for one background: a portrait source, a landscape one, and the plain landscape file as the fallback. */
export const stageBgSources = (bg: StageBg): { portrait: string; landscape: string; fallback: string } => ({
  portrait: srcSet(bg, "port"),
  landscape: srcSet(bg, "land"),
  fallback: `${STAGE_BG_DIR}/stage-${STAGE_BG_FILE[bg]}-land-${STAGE_BG_WIDTHS.land[0]}.webp`,
});

/** Where the picture's colour is while it loads (the first version's gradient, kept as the placeholder behind the picture). */
export const STAGE_BG_PLACEHOLDER: Record<StageBg, string> = {
  A: "#252d4a",
  B: "#9aa3b8",
  C: "#ece7df",
};

/** The clock recomputes once a minute and on wake; nothing else polls. */
export const STAGE_TICK_MS = 60_000;

/** Screen care (OLED iPads): the whole dial shifts by up to 2 px every 10 minutes. */
export const DRIFT_EVERY_MS = 10 * 60_000;
export const DRIFT_MAX_PX = 2;

/** A whole-pixel offset in [-2, 2] on each axis. `random` returns [0, 1]. */
export const driftOffset = (random: () => number = Math.random): { x: number; y: number } => {
  const axis = () => Math.max(-DRIFT_MAX_PX, Math.min(DRIFT_MAX_PX, Math.round(random() * 2 * DRIFT_MAX_PX) - DRIFT_MAX_PX));
  return { x: axis(), y: axis() };
};

/** Air between the dial and the edge of the stage's box, each side (px). The crown sticks out 5% of the dial on the right (10 of 200 units, the picture's crown): `STAGE_CROWN_ROOM` covers it. */
export const STAGE_MARGIN_PX = 16;
export const STAGE_CROWN_ROOM = 1.11;

/** What the page keeps under the dial. It was 52 px for the «Open Equilibrium →» pill (issue #652); the pill is gone (L-17, Clock E) and the stage shows no open icon, so nothing sits under the dial. */
export const STAGE_RESERVE_PX = 0;

const FIT_MARGIN = `2 * var(--stage-margin, ${STAGE_MARGIN_PX}px)`;

/**
 * The dial fits the box it lives in (issue #626): the smaller of the box's width and of its height (less what sits under the dial), each less
 * the margins, divided by `--bc-grow` (1 since Clock B: the Day ring and the view that grew the dial's outer square are gone, L-11; the variable and its fallback of 1 stay so this
 * fit needs no change). The box is `.clock-stage` itself (`container-type: size`, ClockStagePage.css), so `cqw` / `cqh` are the width and height the shell
 * leaves it, with the menu open or folded: not the window (`100vw` ignored the menu, `100dvh` ignored the shell's top bar).
 * `--stage-reserve` is what the page keeps under the dial (0 since Clock E: no pill, no icon on the stage).
 * Used only inside `@supports (width: 1cqw)` (see `stageSizeRules`): iPadOS < 16 has no container units.
 */
export const STAGE_SIZE_CSS =
  `calc(min((100cqw - ${FIT_MARGIN}) / ${STAGE_CROWN_ROOM}, ` +
  `100cqh - ${FIT_MARGIN} - var(--stage-reserve, 0px)) / var(--bc-grow, 1))`;

/**
 * The same fit without container units (issue #652: on an iPad with no `cqw`, the size was invalid and nothing was drawn). The stage's
 * width and visible height come from the page, measured in px (`--stage-w`, `--stage-vh`, set in ClockStagePage.tsx on resize, rotation and
 * when the menu folds); before the first measure they are the window (`100vw`, `100vh`). Every unit here is old (vw, vh, calc, min: Safari 11.1).
 */
export const STAGE_SIZE_FALLBACK_CSS =
  `calc(min((var(--stage-w, 100vw) - ${FIT_MARGIN}) / ${STAGE_CROWN_ROOM}, ` +
  `var(--stage-vh, 100vh) - var(--stage-top, 0px) - ${FIT_MARGIN} - var(--stage-reserve, 0px)) / var(--bc-grow, 1))`;

/**
 * The dial's size as rules on the clock itself (not an inline `--bc-size`: an inline value cannot be put behind `@supports`, and a `cq` value
 * the browser does not know makes the dial's width invalid, so nothing is drawn). The fallback always applies; the container-unit fit
 * replaces it where `cqw` exists. The rules sit on `.bio-clock`, where `--bc-grow` lives.
 */
export const stageSizeRules = (): string =>
  `.clock-stage .bio-clock{--bc-size:${STAGE_SIZE_FALLBACK_CSS};}` +
  `@supports (width: 1cqw){.clock-stage .bio-clock{--bc-size:${STAGE_SIZE_CSS};}}`;
