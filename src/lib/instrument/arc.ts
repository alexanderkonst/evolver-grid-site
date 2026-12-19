/**
 * The open instrument's arc: where each of the four bodies sits around the raised centre crystal, and a
 * model of the box each one takes, so a test can check no label overlaps another body or the crystal at
 * any width. All numbers are CSS px, relative to the stage point (the centre of the raised crystal).
 */

/** The bodies' arc, degrees from the +x axis (canvas y points down, so negative is up), one per body that is not air. */
export const ARC_DEG = [-165, -118, -62, -15] as const;
export const ARC_RADIUS_MAX = 140;
export const ARC_RADIUS_MIN = 96;

/** A body's box: 88 px wide, its top 24 px above its anchor, the crystal 48 px, the name pill below it, then (locked only) the note. */
export const BODY_WIDTH = 88;
export const BODY_TOP = -24;
/** Crystal (48) + gap (4) + name pill (~22). */
export const BODY_HEIGHT = 74;
/** A locked body adds the note: a gap and two lines of 10 px text (~25). */
export const NOTE_HEIGHT = 29;
/** Where the share of the viewport height puts the stage. */
export const STAGE_Y = 0.46;
/** Clear space kept between a body and the centre crystal, and from the top edge of the screen. */
const GAP = 6;
const EDGE = 8;
/** The air label under the crystal. */
const AIR_LABEL = 26;

export const arcRadiusFor = (viewportWidth: number): number =>
  Math.max(ARC_RADIUS_MIN, Math.min(ARC_RADIUS_MAX, (viewportWidth - 84) / 2));

export type Box = { left: number; top: number; right: number; bottom: number };

/**
 * Where body `i` is anchored. A body that would hang into the centre crystal (its box is wider than the gap
 * beside the crystal) rises until its bottom is `GAP` above the crystal's top, but never past the top edge of
 * the screen. A locked body is taller (its note), so it rises further.
 */
export const bodyAnchor = (i: number, locked: boolean, radius: number, airPx: number, viewportHeight = Infinity): { x: number; y: number } => {
  const a = (ARC_DEG[i] * Math.PI) / 180;
  const x = Math.cos(a) * radius;
  let y = Math.sin(a) * radius;
  if (Math.abs(x) - BODY_WIDTH / 2 < airPx / 2 + GAP) {
    y = Math.min(y, -(airPx / 2) - GAP - (BODY_TOP + BODY_HEIGHT + (locked ? NOTE_HEIGHT : 0)));
    if (Number.isFinite(viewportHeight)) y = Math.max(y, EDGE - viewportHeight * STAGE_Y - BODY_TOP);
  }
  return { x, y };
};

export const bodyBox = (anchor: { x: number; y: number }, locked: boolean): Box => ({
  left: anchor.x - BODY_WIDTH / 2,
  right: anchor.x + BODY_WIDTH / 2,
  top: anchor.y + BODY_TOP,
  bottom: anchor.y + BODY_TOP + BODY_HEIGHT + (locked ? NOTE_HEIGHT : 0),
});

/** The centre crystal and its label. */
export const airBox = (airPx: number): Box => ({ left: -airPx / 2, right: airPx / 2, top: -airPx / 2, bottom: airPx / 2 + AIR_LABEL });

export const overlaps = (a: Box, b: Box): boolean => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
