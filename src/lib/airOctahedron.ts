/**
 * The octahedron of air: the pure geometry and timing behind the corner object
 * (docs/specs/your-ai-instrument/sow.md, D1). The canvas lives in
 * `src/components/game/AirOctahedron.tsx`.
 *
 * Approach from docs/assets/your-ai/platonic_canonical_interactive.html: exact vertices, plain 2D
 * canvas, orthographic projection, no 3D library. Vertices (±r,0,0), (0,±r,0), (0,0,±r).
 */

export type Vec3 = readonly [number, number, number];

/** Vertex order: +X, -X, +Y, -Y, +Z, -Z. */
export const octahedronVertices = (r = 1): Vec3[] => [
  [r, 0, 0],
  [-r, 0, 0],
  [0, r, 0],
  [0, -r, 0],
  [0, 0, r],
  [0, 0, -r],
];

/** Eight triangular faces, one per sign octant: an x vertex, a y vertex and a z vertex each. */
export const OCTAHEDRON_FACES: ReadonlyArray<readonly [number, number, number]> = [0, 1].flatMap((x) =>
  [2, 3].flatMap((y) => [4, 5].map((z) => [x, y, z] as const)),
);

/** Twelve edges: every pair of vertices except the three opposite pairs (+X/-X, +Y/-Y, +Z/-Z). */
export const OCTAHEDRON_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [2, 5], [3, 4], [3, 5],
];

/**
 * The octahedron is drawn at 75% of its old size everywhere (issue #653: 25% smaller). The canvas box keeps its size, so
 * the tap target does not shrink (it stays well over 44 px); only the crystal inside it does.
 */
export const OCTAHEDRON_SIZE_FACTOR = 0.75;

/** Slow and endless: one full turn about the vertical axis in about 42 seconds. */
export const YAW_RAD_PER_SEC = (Math.PI * 2) / 42;
/** The tilt drifts on its own slower beat so the turn never repeats the same faces in the same order. */
export const TILT_BEAT_RAD_PER_SEC = (Math.PI * 2) / 61;
/** The roll drifts on a third beat. */
export const ROLL_BEAT_RAD_PER_SEC = (Math.PI * 2) / 83;

/**
 * The look (Sasha's etalon, 2026-11-29): a clear crystal whose FACES carry the look. Each face is a soft
 * sky-blue gradient, the faces turned to the light (upper left) lighter, the lower ones deeper. Edges are
 * hairline seams where two face tones meet, never a bright line, and nothing behind the front faces shows.
 * No halo, no additive glow.
 */
export type SkyTone = { from: string; to: string };
/** Sky tones for the faces, lightest first. The closed glyph and the raised crystal share them. */
export const SKY_LIGHT: SkyTone = { from: "#cfe3f3", to: "#9ec3e3" };
export const SKY_MID: SkyTone = { from: "#a9cbe8", to: "#6fa3d3" };
export const SKY_DEEP: SkyTone = { from: "#7fb0dc", to: "#3f7fc0" };
const hexToRgb = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
const mixHex = (a: string, b: string, t: number): string => {
  const [x, y] = [hexToRgb(a), hexToRgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
};
/** The sky tone of a face by how much it faces the light: 1 = the light tone, 0.5 = mid, 0 = deep. */
export const skyToneAt = (lit: number): SkyTone => {
  const l = Math.min(1, Math.max(0, lit));
  const [a, b, t] = l >= 0.5 ? [SKY_MID, SKY_LIGHT, (l - 0.5) * 2] : [SKY_DEEP, SKY_MID, l * 2];
  return { from: mixHex(a.from, b.from, t), to: mixHex(a.to, b.to, t) };
};
/** Face fill alpha: near-opaque, so nothing behind a front face shows through it. */
export const FACE_ALPHA = 0.85;
/** The seam between two faces: hairline, faint. */
export const EDGE_ALPHA_FRONT = 0.2;
export const EDGE_WIDTH_FRONT = 0.75;
/** The same seam on the closed glyph's 104 px viewBox (SVG units). */
export const GLYPH_SEAM_WIDTH = 0.5;
export const GLYPH_SEAM_ALPHA = 0.2;

/**
 * The raised crystal's size on the stage (CSS px): a share of the shorter viewport side, clamped, so it
 * holds its place from a small phone to a large desktop. Edge widths are fixed px, so it never goes
 * below `CRYSTAL_MIN_PX`; the bodies' arc (radius 96 to 140) stays clear of it at `CRYSTAL_MAX_PX`.
 */
export const CRYSTAL_SHARE = 0.21;
export const CRYSTAL_MIN_PX = 120;
export const CRYSTAL_MAX_PX = 168;
export const crystalPx = (vw: number, vh: number): number => {
  const short = Math.min(vw, vh);
  if (!Number.isFinite(short) || short <= 0) return CRYSTAL_MIN_PX;
  return Math.round(Math.min(CRYSTAL_MAX_PX, Math.max(CRYSTAL_MIN_PX, short * CRYSTAL_SHARE)));
};

/** Performance budget: the loop draws at most this many frames per second. */
export const MAX_FPS = 30;
export const FRAME_MS = 1000 / MAX_FPS;
/** Frame-skip tolerance so a 60 Hz display lands on every second frame, not every third. */
const FRAME_SLACK_MS = 2;

export type Pose = { yaw: number; tilt: number; roll: number };

/** The still view: the one used for reduced motion, the open panel and the header. Shows 4 faces and both apexes. */
export const STATIC_POSE: Pose = { yaw: 0.62, tilt: 0.52, roll: 0.14 };

/** The pose at `seconds` of accumulated spin. Always finite, never repeats exactly. */
export const poseAt = (seconds: number): Pose => ({
  yaw: STATIC_POSE.yaw + seconds * YAW_RAD_PER_SEC,
  tilt: STATIC_POSE.tilt + 0.38 * Math.sin(seconds * TILT_BEAT_RAD_PER_SEC),
  roll: STATIC_POSE.roll + 0.22 * Math.sin(seconds * ROLL_BEAT_RAD_PER_SEC),
});

/** Rotate by yaw (about Y), then tilt (about X), then roll (about Z). Right-handed, +Z toward the viewer. */
export const rotate = ([x, y, z]: Vec3, { yaw, tilt, roll }: Pose): Vec3 => {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const y2 = y * ct - z1 * st;
  const z2 = y * st + z1 * ct;
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  return [x1 * cr - y2 * sr, x1 * sr + y2 * cr, z2];
};

export type DrawnFace = {
  /** Screen-space points, canvas y down. */
  points: [number, number][];
  /** Outward unit normal after rotation; z > 0 faces the viewer. */
  normal: Vec3;
  /** Mean depth; larger is nearer. */
  depth: number;
};

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Outward unit normal of a face of the origin-centred solid (faces are wound arbitrarily, so orient it away from the centre). */
const outwardNormal = (p: Vec3, q: Vec3, r: Vec3): Vec3 => {
  const n = cross(sub(q, p), sub(r, p));
  const len = Math.hypot(n[0], n[1], n[2]) || 1;
  const sign = n[0] * (p[0] + q[0] + r[0]) + n[1] * (p[1] + q[1] + r[1]) + n[2] * (p[2] + q[2] + r[2]) < 0 ? -1 : 1;
  return [(sign * n[0]) / len, (sign * n[1]) / len, (sign * n[2]) / len];
};

/**
 * The eight faces projected for a pose, sorted far to near (painter's order, exact for a convex solid).
 * `scale` is pixels per unit of r, `cx`/`cy` the screen centre.
 */
export const projectFaces = (pose: Pose, scale: number, cx: number, cy: number): DrawnFace[] => {
  const rotated = octahedronVertices(1).map((v) => rotate(v, pose));
  return OCTAHEDRON_FACES.map(([a, b, c]) => {
    const [p, q, r] = [rotated[a], rotated[b], rotated[c]];
    return {
      points: [p, q, r].map((v): [number, number] => [cx + v[0] * scale, cy - v[1] * scale]),
      normal: outwardNormal(p, q, r),
      depth: (p[2] + q[2] + r[2]) / 3,
    };
  }).sort((f, g) => f.depth - g.depth);
};

/**
 * The twelve edges projected for a pose, far to near. `front` is true when the edge borders a face turned to
 * the viewer (the silhouette included); an edge with no front face is behind the crystal and is never drawn.
 */
export const projectEdges = (pose: Pose, scale: number, cx: number, cy: number) => {
  const rotated = octahedronVertices(1).map((v) => rotate(v, pose));
  const turned = OCTAHEDRON_FACES.filter(([a, b, c]) => outwardNormal(rotated[a], rotated[b], rotated[c])[2] > 0);
  return OCTAHEDRON_EDGES.map(([a, b]) => ({
    from: [cx + rotated[a][0] * scale, cy - rotated[a][1] * scale] as [number, number],
    to: [cx + rotated[b][0] * scale, cy - rotated[b][1] * scale] as [number, number],
    depth: (rotated[a][2] + rotated[b][2]) / 2,
    front: turned.some((f) => f.includes(a) && f.includes(b)),
  })).sort((e, f) => e.depth - f.depth);
};

/**
 * Frame gate for the capped loop. Returns the new "last drawn" timestamp when a frame should be drawn,
 * or null to skip this rAF tick.
 */
export const frameGate = (now: number, last: number): number | null => (now - last >= FRAME_MS - FRAME_SLACK_MS ? now : null);

/** True when the loop must not run: tab hidden, panel open, or reduced motion. */
export const shouldAnimate = ({ hidden, panelOpen, reduced }: { hidden: boolean; panelOpen: boolean; reduced: boolean }): boolean =>
  !hidden && !panelOpen && !reduced;
