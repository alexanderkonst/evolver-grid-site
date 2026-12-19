/**
 * The ink line (docs/specs/navigation-instrument/architecture.md §6, phase 3; GoBY §25: "Where next?").
 * Pure functions only: no React, no DOM.
 *
 * The line is a bearing, never a route: one stroke from where the player is to the glowing place. It
 * never shows by default. It is drawn only when the player chooses the next move on the ether face.
 * (The «Lost? Show me the way» offer, with its lost-signs reducer, was removed in issue #653.)
 */

/** The line's life, ms: drawn, held, then faded. Reduced motion: a static dotted line held for INK_STATIC_MS. */
export const INK_DRAW_MS = 900;
export const INK_HOLD_MS = 1400;
export const INK_FADE_MS = 700;
export const INK_STATIC_MS = 4000;

export type Point = { x: number; y: number };

// ---------------------------------------------------------------------------------------------
// Geometry
// ---------------------------------------------------------------------------------------------

/** The line stops this far short of the glowing place, so the glow stays visible. */
const STOP_SHORT = 14;
/** How far the stroke bows, as a share of its length: a brush stroke, not a ruler. */
const BOW = 0.12;

/**
 * Where the line aims. A glowing place that is on screen is the target itself; one that is off screen (a
 * map wider than the window) is aimed at along the same line of sight, stopping `margin` px inside the
 * screen edge: a bearing, not a route. `from` is expected to be on screen.
 */
export const clampToScreen = (from: Point, to: Point, width: number, height: number, margin = 24): Point => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const reach = (start: number, delta: number, max: number): number =>
    delta > 0 ? (max - margin - start) / delta : delta < 0 ? (margin - start) / delta : Infinity;
  const t = Math.min(1, reach(from.x, dx, width), reach(from.y, dy, height));
  if (!(t >= 0)) return { x: Math.min(Math.max(to.x, margin), width - margin), y: Math.min(Math.max(to.y, margin), height - margin) };
  return { x: from.x + dx * t, y: from.y + dy * t };
};

/** One quadratic stroke `from` → just short of `to`, and where it ends (for the small ink dot). */
export const inkPath = (from: Point, to: Point): { d: string; end: Point } => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  if (len < 1) return { d: `M${r(from.x)} ${r(from.y)} Q${r(from.x)} ${r(from.y)} ${r(from.x)} ${r(from.y)}`, end: { x: from.x, y: from.y } };
  const short = Math.min(STOP_SHORT, len / 2);
  const end = { x: to.x - (dx / len) * short, y: to.y - (dy / len) * short };
  const cx = (from.x + end.x) / 2 - (dy / len) * len * BOW;
  const cy = (from.y + end.y) / 2 + (dx / len) * len * BOW;
  return { d: `M${r(from.x)} ${r(from.y)} Q${r(cx)} ${r(cy)} ${r(end.x)} ${r(end.y)}`, end };
};

const r = (n: number): number => Math.round(n * 10) / 10;
