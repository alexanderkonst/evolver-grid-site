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

/**
 * The dial: 92% of the shorter screen side, inside the safe-area insets. Pure CSS, so a rotation
 * re-centres it with no script. Passed to `BiologicClock` as its `size`. `--stage-reserve` (ClockStagePage.css) is 0 in view 1 and the
 * height of the open words panel in views 2–3: the dial then leaves that room under itself, so the panel never covers it (issue #623).
 */
export const STAGE_SIZE_CSS =
  "calc(min(100vw - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px), " +
  "100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - var(--stage-reserve, 0px)) * 0.92)";
