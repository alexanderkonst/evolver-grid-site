/**
 * The iPad clock stage on /equilibrium: the pure parts (spec docs/specs/equilibrium/biologic_clock_rings_spec.md,
 * «iPad clock stage on /equilibrium»). The page is `src/pages/ClockStagePage.tsx`.
 */

/** Three moonlit backgrounds: A moonlit night, B full-moon light (default), C pearl. Mockup stage-v1. */
export type StageBg = "A" | "B" | "C";
export const STAGE_BGS: readonly StageBg[] = ["A", "B", "C"];
export const DEFAULT_STAGE_BG: StageBg = "B";
export const STAGE_BG_KEY = "bioclock-stage-bg";

/** CSS only, no image. Each is a soft radial moonlight field behind the dial. */
export const STAGE_BG_CSS: Record<StageBg, string> = {
  A: "radial-gradient(ellipse 85% 85% at 50% 46%, #46537a 0%, #252d4a 42%, #0c101f 100%)",
  B: "radial-gradient(ellipse 85% 85% at 50% 46%, #f4f0e2 0%, #cfd2d8 38%, #7d88a3 78%, #4a5470 100%)",
  C: "radial-gradient(ellipse 90% 90% at 50% 46%, #fbf8f3 0%, #ece7df 45%, #cfc9c4 100%)",
};

export const nextStageBg = (bg: StageBg): StageBg => STAGE_BGS[(STAGE_BGS.indexOf(bg) + 1) % STAGE_BGS.length];

interface BgStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const isStageBg = (v: string | null): v is StageBg => v === "A" || v === "B" || v === "C";

export const loadStageBg = (storage: Pick<BgStorage, "getItem"> | null): StageBg => {
  try {
    const v = storage?.getItem(STAGE_BG_KEY) ?? null;
    return isStageBg(v) ? v : DEFAULT_STAGE_BG;
  } catch {
    return DEFAULT_STAGE_BG; // Safari private mode
  }
};

export const saveStageBg = (storage: Pick<BgStorage, "setItem"> | null, bg: StageBg): void => {
  try {
    storage?.setItem(STAGE_BG_KEY, bg);
  } catch {
    // the choice just won't persist
  }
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

/** What the page keeps under the dial: the «Open Equilibrium →» door (44 px) and the 8 px above it (issue #652). */
export const STAGE_RESERVE_PX = 52;

const FIT_MARGIN = `2 * var(--stage-margin, ${STAGE_MARGIN_PX}px)`;

/**
 * The dial fits the box it lives in (issue #626): the smaller of the box's width and of its height (less what sits under the dial), each less
 * the margins, divided by `--bc-grow` (1 since Clock B: the Day ring and the view that grew the dial's outer square are gone, L-11; the variable and its fallback of 1 stay so this
 * fit needs no change). The box is `.clock-stage` itself (`container-type: size`, ClockStagePage.css), so `cqw` / `cqh` are the width and height the shell
 * leaves it, with the menu open or folded: not the window (`100vw` ignored the menu, `100dvh` ignored the shell's top bar).
 * `--stage-reserve` is what the page keeps under the dial: the «Open Equilibrium →» door (ClockStagePage.css).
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
