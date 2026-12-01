/**
 * The four element crystals: Fire (tetrahedron), Water (icosahedron), Earth (cube), Aether (dodecahedron).
 * Same family as the My AI octahedron of air (`airOctahedron.ts`): exact vertices, plain 2D canvas,
 * orthographic projection, no 3D library. The canvas lives in `src/components/game/ElementCrystal.tsx`.
 *
 * The drawing is a port of the approved reference page (v3):
 * `docs/assets/infographics/solids/live/five-elements-live.html`. Pose, light, the frame gate and
 * `shouldAnimate` are NOT repeated here; they come from `airOctahedron.ts`.
 *
 * Geometry and projection are pure (tested in `__tests__/elementCrystals.test.ts`); the `draw*` functions
 * only paint on a canvas context handed to them.
 */
import { rotate, type Pose, type Vec3 } from "@/lib/airOctahedron";

export type CrystalElement = "fire" | "water" | "earth" | "aether";
export const CRYSTAL_ELEMENTS: readonly CrystalElement[] = ["fire", "water", "earth", "aether"];

const TAU = Math.PI * 2;
const PHI = (1 + Math.sqrt(5)) / 2;
const EPS = 1e-6;

/** Light from the upper left, a little toward the viewer (the same direction as the air octahedron). */
export const LIGHT: Vec3 = (() => {
  const v: Vec3 = [-0.45, 0.6, 0.66];
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
})();

const norm = (v: Vec3): Vec3 => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// ---- Regular solids, circumradius 1 ----

/** Fire's pyramid is seen from the side: the apex is turned up, then the body tips about X by this much. */
export const FIRE_TILT = -0.45;

/**
 * Tetrahedron, circumradius 1. First pre-rotated so vertex 0 points to +Y (Rodrigues), then tipped about X
 * by `tilt` (default `FIRE_TILT`). `tilt = 0` gives the apex exactly at (0, 1, 0).
 */
export const tetrahedronVertices = (tilt = FIRE_TILT): Vec3[] => {
  const v = ([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]] as Vec3[]).map(norm);
  const up: Vec3 = [0, 1, 0];
  const a = v[0];
  const k = norm(cross(a, up));
  const th = Math.acos(dot(a, up));
  const c = Math.cos(th);
  const s = Math.sin(th);
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  return v.map((p) => {
    const kxp = cross(k, p);
    const kd = dot(k, p);
    const q = [0, 1, 2].map((i) => p[i] * c + kxp[i] * s + k[i] * kd * (1 - c));
    return [q[0], q[1] * ct - q[2] * st, q[1] * st + q[2] * ct] as Vec3;
  });
};

export const cubeVertices = (): Vec3[] => {
  const v: Vec3[] = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push(norm([x, y, z]));
  return v;
};

export const icosahedronVertices = (): Vec3[] => {
  const v: Vec3[] = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) v.push([0, a, b * PHI], [a, b * PHI, 0], [b * PHI, 0, a]);
  return v.map(norm);
};

export const dodecahedronVertices = (): Vec3[] => {
  const v: Vec3[] = [];
  const ip = 1 / PHI;
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x, y, z]);
  for (const a of [-1, 1]) for (const b of [-1, 1]) v.push([0, a * ip, b * PHI], [a * ip, b * PHI, 0], [a * PHI, 0, b * ip]);
  return v.map(norm);
};

export type SolidFace = {
  /** Vertex indices, in order around the face. */
  idx: number[];
  /** Outward unit normal (object space). */
  n: Vec3;
  /** Face-local coordinates of each vertex (object space), so a texture slice turns with the body. */
  uv: [number, number][];
};
export type SolidEdge = { a: number; b: number; faces: number[] };
export type Solid = { v: Vec3[]; faces: SolidFace[]; edges: SolidEdge[] };

/** Faces (planes touching the most vertices on the hull's outside) and edges from a vertex set alone. */
export const buildSolid = (verts: Vec3[]): Solid => {
  const faces: SolidFace[] = [];
  const seen = new Set<string>();
  const n = verts.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        let nm = cross(sub(verts[j], verts[i]), sub(verts[k], verts[i]));
        if (Math.hypot(nm[0], nm[1], nm[2]) < EPS) continue;
        nm = norm(nm);
        let d = dot(nm, verts[i]);
        if (d < 0) {
          nm = [-nm[0], -nm[1], -nm[2]];
          d = -d;
        }
        if (d < EPS) continue;
        let ok = true;
        const on: number[] = [];
        for (let m = 0; m < n; m++) {
          const e = dot(nm, verts[m]);
          if (e > d + 1e-6) {
            ok = false;
            break;
          }
          if (Math.abs(e - d) < 1e-6) on.push(m);
        }
        if (!ok) continue;
        const key = on.slice().sort((a, b) => a - b).join(",");
        if (seen.has(key)) continue;
        seen.add(key);
        const c = [0, 0, 0];
        for (const m of on) {
          c[0] += verts[m][0];
          c[1] += verts[m][1];
          c[2] += verts[m][2];
        }
        const centre: Vec3 = [c[0] / on.length, c[1] / on.length, c[2] / on.length];
        const u = norm(sub(verts[on[0]], centre));
        const w = cross(nm, u);
        const angle = (m: number) => {
          const p = sub(verts[m], centre);
          return Math.atan2(dot(p, w), dot(p, u));
        };
        on.sort((a, b) => angle(a) - angle(b));
        const uv = on.map((m): [number, number] => {
          const p = sub(verts[m], centre);
          return [dot(p, u), dot(p, w)];
        });
        faces.push({ idx: on, n: nm, uv });
      }
    }
  }
  const byKey = new Map<string, SolidEdge>();
  const edges: SolidEdge[] = [];
  faces.forEach((f, fi) => {
    f.idx.forEach((a, q) => {
      const b = f.idx[(q + 1) % f.idx.length];
      const key = `${Math.min(a, b)}-${Math.max(a, b)}`;
      let e = byKey.get(key);
      if (!e) {
        e = { a, b, faces: [] };
        byKey.set(key, e);
        edges.push(e);
      }
      e.faces.push(fi);
    });
  });
  return { v: verts, faces, edges };
};

const VERTICES: Record<CrystalElement, () => Vec3[]> = {
  fire: () => tetrahedronVertices(),
  water: icosahedronVertices,
  earth: cubeVertices,
  aether: dodecahedronVertices,
};

const solidCache: Partial<Record<CrystalElement, Solid>> = {};
/** The solid of an element, built once. */
export const solidOf = (element: CrystalElement): Solid => (solidCache[element] ??= buildSolid(VERTICES[element]()));

// ---- Projection (pure) ----

export type Pt = { x: number; y: number; z: number };
export type ProjectedFace = {
  i: number;
  pts: Pt[];
  /** Rotated outward normal; z > 0 faces the viewer. */
  n: Vec3;
  front: boolean;
  /** 0 = turned from the light, 1 = facing it. */
  lit: number;
  /** Mean depth; larger is nearer. */
  z: number;
};

/**
 * Project a solid for a pose onto a square canvas of `size` device px (3 CSS px of margin, so edges are
 * never clipped). Faces come back in solid order; `order` is the same faces far to near (painter's order).
 */
export const projectSolid = (solid: Solid, pose: Pose, size: number, dpr = 1) => {
  const c = size / 2;
  const sc = size / 2 - 3 * dpr;
  const P = solid.v.map((v): Pt => {
    const r = rotate(v, pose);
    return { x: c + r[0] * sc, y: c - r[1] * sc, z: r[2] };
  });
  const F = solid.faces.map((f, i): ProjectedFace => {
    const n = rotate(f.n, pose);
    const pts = f.idx.map((k) => P[k]);
    return {
      i,
      pts,
      n,
      front: n[2] > 0,
      lit: Math.max(0, dot(n, LIGHT)),
      z: pts.reduce((s, p) => s + p.z, 0) / pts.length,
    };
  });
  const order = F.slice().sort((a, b) => a.z - b.z);
  return { P, F, order, sc, c };
};

/** Convex hull of the projected points (the live silhouette), counter-clockwise on screen. */
export const hull = (pts: readonly { x: number; y: number }[]) => {
  const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  const cr = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo: typeof p = [];
  const up: typeof p = [];
  for (const q of p) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  lo.pop();
  up.pop();
  return lo.concat(up);
};

type M6 = [number, number, number, number, number, number];
/** Affine map from three source points to three screen points (exact under orthographic projection). */
export const affine = (s: readonly (readonly [number, number])[], d: readonly { x: number; y: number }[]): M6 | null => {
  const u0 = s[0][0];
  const v0 = s[0][1];
  const du1 = s[1][0] - u0;
  const dv1 = s[1][1] - v0;
  const du2 = s[2][0] - u0;
  const dv2 = s[2][1] - v0;
  const det = du1 * dv2 - du2 * dv1;
  if (Math.abs(det) < EPS) return null;
  const x0 = d[0].x;
  const y0 = d[0].y;
  const dx1 = d[1].x - x0;
  const dy1 = d[1].y - y0;
  const dx2 = d[2].x - x0;
  const dy2 = d[2].y - y0;
  const a = (dx1 * dv2 - dx2 * dv1) / det;
  const c = (dx2 * du1 - dx1 * du2) / det;
  const b = (dy1 * dv2 - dy2 * dv1) / det;
  const dd = (dy2 * du1 - dy1 * du2) / det;
  return [a, b, c, dd, x0 - a * u0 - c * v0, y0 - b * u0 - dd * v0];
};

// ---- Look (approved v3 values) ----

/** Seam colour and core strength per element. */
const SEAM: Record<CrystalElement, [string, number]> = {
  fire: ["255,240,225", 0.75],
  water: ["200,245,245", 0.6],
  earth: ["235,200,165", 0.5],
  aether: ["205,218,235", 0.45],
};
/** Seam widths as shares of the crystal's radius R (px per unit of r): core sigma 0.0054R, halo sigma 0.024R. */
export const SEAM_CORE_SIGMA = 0.0054;
export const SEAM_HALO_SIGMA = 0.024;
/** Water's inside turns once per this many seconds, against the body. */
export const WATER_TURN_SECONDS = 90;
/** A slice of the inside texture on each front face turns with the body at this alpha. */
export const SLICE_ALPHA = 0.22;
/** Fire's heart pulses on a 3 s beat. */
export const FIRE_PULSE_SECONDS = 3;

/** Inlaid salt crystals per cube face: [x, y, size, angle] in face coordinates (seeded, rng 11). */
export const SALT: ReadonlyArray<ReadonlyArray<readonly [number, number, number, number]>> = [
  [[0.499, 0.573, 0.052, 0.232], [0.808, 0.191, 0.058, 1.49], [0.588, 0.406, 0.081, 1.041]],
  [[0.338, 0.239, 0.097, 1.053], [0.509, 0.728, 0.083, 1.541], [0.287, 0.539, 0.079, 0.555]],
  [[0.309, 0.718, 0.102, 0.202], [0.476, 0.34, 0.055, 1.407], [0.45, 0.246, 0.09, 0.318], [0.789, 0.296, 0.052, 0.315], [0.389, 0.478, 0.104, 1.095]],
  [[0.384, 0.152, 0.06, 1.565], [0.471, 0.638, 0.053, 0.053], [0.749, 0.563, 0.069, 0.499], [0.204, 0.264, 0.051, 1.318]],
  [[0.232, 0.672, 0.062, 0.097], [0.571, 0.785, 0.052, 1.265], [0.277, 0.207, 0.051, 0.46]],
  [[0.664, 0.495, 0.101, 0.341], [0.367, 0.326, 0.109, 1.478], [0.385, 0.454, 0.069, 1.173], [0.169, 0.189, 0.074, 0.385]],
];
/** Salt facets by quadrant (colours pre-brightened x1.12): right 0.48, bottom 1.0, left 0.78, top 0.64. */
const SALT_FACET = {
  right: "rgba(127,125,123,0.62)",
  bottom: "rgba(255,255,255,0.62)",
  left: "rgba(206,203,199,0.62)",
  top: "rgba(169,166,163,0.62)",
};
/** Texture offsets for the six cube faces in the 512 px clay image, and the square cut from it. */
const CLAY: ReadonlyArray<readonly [number, number]> = [[0, 0], [212, 0], [0, 212], [212, 212], [106, 46], [46, 150]];
const CLAY_S = 300;
const CLAY_FALLBACK = "rgb(168,123,90)";

/** Texture files under `public/game/elements/`. */
export const TEXTURE_FILES: Record<CrystalElement, string> = {
  fire: "fire-inside",
  water: "water-inside",
  earth: "earth-clay",
  aether: "aether-inside",
};
export const textureUrl = (element: CrystalElement) => `/game/elements/${TEXTURE_FILES[element]}.jpg`;

// ---- Painting ----

export type CrystalTexture = HTMLImageElement;
export const textureReady = (img: CrystalTexture | null | undefined): img is CrystalTexture => !!img && img.complete && img.naturalWidth > 0;

type Ctx = CanvasRenderingContext2D;
type XY = { x: number; y: number };

const polyPath = (ctx: Ctx, pts: readonly XY[]) => {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
};

const faceGrad = (ctx: Ctx, pts: readonly XY[]) => {
  let mx = 0;
  let my = 0;
  for (let i = 1; i < pts.length; i++) {
    mx += pts[i].x;
    my += pts[i].y;
  }
  mx /= pts.length - 1;
  my /= pts.length - 1;
  return ctx.createLinearGradient(pts[0].x, pts[0].y, mx, my);
};

/** The face's own piece of the inside image, in body coordinates, wrapping: it turns with the body. */
const drawSlice = (ctx: Ctx, f: ProjectedFace, face: SolidFace, pat: CanvasPattern, tw: number, th: number) => {
  const ou = 0.5 + 0.23 * f.i;
  const ov = 0.5 + 0.11 * f.i;
  const s = face.uv.map((q): [number, number] => [(q[0] * 0.55 + ou) * tw, (q[1] * 0.55 + ov) * th]);
  const m = affine(s, f.pts);
  if (!m) return;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const q of s) {
    x0 = Math.min(x0, q[0]);
    y0 = Math.min(y0, q[1]);
    x1 = Math.max(x1, q[0]);
    y1 = Math.max(y1, q[1]);
  }
  ctx.save();
  polyPath(ctx, f.pts);
  ctx.clip();
  ctx.setTransform(...m);
  ctx.globalAlpha = SLICE_ALPHA;
  ctx.fillStyle = pat;
  ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
  ctx.restore();
};

const polyXY = (ctx: Ctx, xy: number[]) => {
  ctx.beginPath();
  ctx.moveTo(xy[0], xy[1]);
  for (let i = 2; i < xy.length; i += 2) ctx.lineTo(xy[i], xy[i + 1]);
  ctx.closePath();
};

/** Salt crystals inlaid in a clay face, fixed in face coordinates. */
const drawSalt = (ctx: Ctx, f: ProjectedFace, face: SolidFace) => {
  const m = affine(face.uv, f.pts);
  if (!m) return;
  ctx.save();
  polyPath(ctx, f.pts);
  ctx.clip();
  for (const s of SALT[f.i % 6]) {
    const k = 1.155 * s[2];
    const ca = Math.cos(s[3]);
    const sa = Math.sin(s[3]);
    ctx.setTransform(...m);
    ctx.transform(k * ca, k * sa, -k * sa, k * ca, (s[0] - 0.5) * 1.155, (s[1] - 0.5) * 1.155);
    // Small shadow down-right, outside the crystal: it sits in the clay.
    ctx.save();
    ctx.beginPath();
    ctx.rect(-4, -4, 8, 8);
    ctx.rect(-1, -0.8, 2, 1.6);
    ctx.clip("evenodd");
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(0.28 - 1.05, -0.28 - 0.84, 2.1, 1.68);
    ctx.restore();
    // Translucent body in four facets, one per quadrant.
    ctx.fillStyle = SALT_FACET.right;
    polyXY(ctx, [0, 0, 0.8, 0.8, 1, 0.8, 1, -0.8, 0.8, -0.8]);
    ctx.fill();
    ctx.fillStyle = SALT_FACET.bottom;
    polyXY(ctx, [0, 0, 0.8, 0.8, -0.8, 0.8]);
    ctx.fill();
    ctx.fillStyle = SALT_FACET.left;
    polyXY(ctx, [0, 0, -0.8, 0.8, -1, 0.8, -1, -0.8, -0.8, -0.8]);
    ctx.fill();
    ctx.fillStyle = SALT_FACET.top;
    polyXY(ctx, [0, 0, -0.8, -0.8, 0.8, -0.8]);
    ctx.fill();
    // Thin bright rim.
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 0.1;
    ctx.strokeRect(-0.92, -0.736, 1.84, 1.472);
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.restore();
};

/** Approved seams: an additive core and halo along each edge, drawn last. */
const drawSeams = (ctx: Ctx, solid: Solid, P: readonly Pt[], element: CrystalElement, sc: number) => {
  const [col, k] = SEAM[element];
  const sh = SEAM_HALO_SIGMA * sc;
  const wc = Math.max(1, 2 * SEAM_CORE_SIGMA * sc * 1.7);
  const front: SolidEdge[] = [];
  const back: SolidEdge[] = [];
  for (const e of solid.edges) ((P[e.a].z + P[e.b].z) / 2 > -0.02 ? front : back).push(e);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const pass = (list: SolidEdge[], coreK: number, haloK: number) => {
    if (!list.length) return;
    ctx.beginPath();
    for (const e of list) {
      ctx.moveTo(P[e.a].x, P[e.a].y);
      ctx.lineTo(P[e.b].x, P[e.b].y);
    }
    ctx.shadowColor = `rgb(${col})`;
    ctx.shadowBlur = sh * 2;
    ctx.lineWidth = 2.4 * sh;
    ctx.strokeStyle = `rgba(${col},${haloK * 0.5})`;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.lineWidth = wc;
    ctx.strokeStyle = `rgba(${col},${Math.min(1, coreK * 0.35)})`;
    ctx.stroke();
    ctx.lineWidth = Math.max(0.6, wc * 0.45);
    ctx.strokeStyle = `rgba(${col},${Math.min(1, coreK * 0.38)})`;
    ctx.stroke();
  };
  if (element !== "earth") pass(back, 0.22, 0.03);
  pass(front, k, 0.1);
  ctx.restore();
};

/** Draw a triangle of an image onto a triangle of the canvas, grown by 0.5 CSS px to hide seams. */
const drawTexTri = (ctx: Ctx, img: CrystalTexture, s: [number, number][], d: XY[], dpr: number) => {
  const m = affine(s, d);
  if (!m) return;
  const cx = (d[0].x + d[1].x + d[2].x) / 3;
  const cy = (d[0].y + d[1].y + d[2].y) / 3;
  const grow = 0.5 * dpr;
  const g = d.map((p) => {
    const vx = p.x - cx;
    const vy = p.y - cy;
    const l = Math.hypot(vx, vy) || 1;
    return { x: p.x + (vx / l) * grow, y: p.y + (vy / l) * grow };
  });
  ctx.save();
  polyPath(ctx, g);
  ctx.clip();
  ctx.setTransform(...m);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
};

const patterns = new WeakMap<Ctx, Partial<Record<CrystalElement, CanvasPattern>>>();
const patternFor = (ctx: Ctx, element: CrystalElement, tex: CrystalTexture): CanvasPattern | null => {
  let byEl = patterns.get(ctx);
  if (!byEl) patterns.set(ctx, (byEl = {}));
  const have = byEl[element];
  if (have) return have;
  const made = ctx.createPattern(tex, "repeat");
  if (made) byEl[element] = made;
  return made;
};

export type CrystalDrawOptions = {
  element: CrystalElement;
  pose: Pose;
  /** Accumulated spin seconds: drives Water's inside and Fire's heart. 0 for the still frame. */
  seconds: number;
  /** The inside / clay image once loaded; null draws the crystal without texture. */
  texture: CrystalTexture | null;
  /** Device pixel ratio the canvas was sized with. */
  dpr: number;
};

const drawEarth = (ctx: Ctx, solid: Solid, o: CrystalDrawOptions, proj: ReturnType<typeof projectSolid>) => {
  const { order, P, sc } = proj;
  const img = textureReady(o.texture) ? o.texture : null;
  for (const f of order) {
    if (!f.front) continue;
    if (img) {
      const [u, v] = CLAY[f.i % 6];
      const s = CLAY_S;
      const T: [number, number][] = [[u, v], [u + s, v], [u + s, v + s], [u, v + s]];
      const tri1: [number, number][] = [T[0], T[1], T[2]];
      const tri2: [number, number][] = [T[0], T[2], T[3]];
      drawTexTri(ctx, img, tri1, [f.pts[0], f.pts[1], f.pts[2]], o.dpr);
      drawTexTri(ctx, img, tri2, [f.pts[0], f.pts[2], f.pts[3]], o.dpr);
      // Slightly brighter clay: add 0.12 of itself.
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.12;
      drawTexTri(ctx, img, tri1, [f.pts[0], f.pts[1], f.pts[2]], o.dpr);
      drawTexTri(ctx, img, tri2, [f.pts[0], f.pts[2], f.pts[3]], o.dpr);
      ctx.restore();
    } else {
      ctx.fillStyle = CLAY_FALLBACK;
      polyPath(ctx, f.pts);
      ctx.fill();
    }
    drawSalt(ctx, f, solid.faces[f.i]);
    polyPath(ctx, f.pts);
    ctx.fillStyle = `rgba(0,0,0,${0.4 * (1 - f.lit)})`;
    ctx.fill();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = `rgba(255,230,200,${0.1 * f.lit})`;
    ctx.fill();
    ctx.restore();
  }
  drawSeams(ctx, solid, P, "earth", sc);
};

const drawGlass = (ctx: Ctx, solid: Solid, o: CrystalDrawOptions, proj: ReturnType<typeof projectSolid>) => {
  const { element, seconds: t } = o;
  const { P, order, sc, c } = proj;
  const size = ctx.canvas.width;
  const tex = textureReady(o.texture) ? o.texture : null;
  ctx.save();
  polyPath(ctx, hull(P));
  ctx.clip();
  if (tex) {
    // The inside is screen-fixed (it does not turn with the body); Water's alone turns, once per 90 s.
    if (element === "water") {
      ctx.translate(c, c);
      ctx.rotate((-t * TAU) / WATER_TURN_SECONDS);
      ctx.translate(-c, -c);
    }
    ctx.drawImage(tex, 0, 0, size, size);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (element === "aether") {
      // Dimmed toward moonstone.
      ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = "rgb(219,227,242)";
      ctx.fillRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgb(10,14,24)";
      ctx.fillRect(0, 0, size, size);
    }
  }
  if (element === "fire") {
    // A warm heart, pulsing gently.
    const sig = 0.22 * sc;
    const gy = c * 1.08;
    const gs = 0.25 + 0.15 * Math.sin((t * TAU) / FIRE_PULSE_SECONDS);
    const rg = ctx.createRadialGradient(c, gy, 0, c, gy, 3 * sig);
    for (let q = 0; q <= 10; q++) {
      const rr = (q / 10) * 3;
      rg.addColorStop(q / 10, `rgba(255,236,190,${(gs * Math.exp((-rr * rr) / 2)).toFixed(4)})`);
    }
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = rg;
    ctx.fillRect(c - 3 * sig, gy - 3 * sig, 6 * sig, 6 * sig);
  }
  ctx.restore();

  const pat = tex ? patternFor(ctx, element, tex) : null;
  for (const f of order) {
    if (!f.front) continue;
    if (pat && tex) drawSlice(ctx, f, solid.faces[f.i], pat, tex.naturalWidth, tex.naturalHeight);
    const gr = faceGrad(ctx, f.pts);
    gr.addColorStop(0, `rgba(255,255,255,${0.22 * f.lit + 0.04})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    polyPath(ctx, f.pts);
    ctx.fillStyle = gr;
    ctx.fill();
    ctx.fillStyle = `rgba(0,0,0,${0.1 * (1 - f.lit)})`;
    ctx.fill();
    if (element === "aether") {
      // A light iridescent tint from the face normal.
      const h = f.n[0] * 0.7 + f.n[1] * 0.3 + f.i * 0.13;
      const ir = [0, 1 / 3, 2 / 3].map((off) => Math.round((Math.sin(TAU * (h + off)) * 0.5 + 0.5) * 255));
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = `rgba(${ir.join(",")},0.035)`;
      ctx.fill();
      ctx.restore();
    }
  }
  drawSeams(ctx, solid, P, element, sc);
};

/**
 * Paint one crystal on a square canvas, in device pixels (the canvas is cleared first). Without a texture
 * the crystal is drawn bare: the same silhouette, faces and seams, so the box never changes size.
 */
export const drawElementCrystal = (ctx: Ctx, o: CrystalDrawOptions) => {
  const size = ctx.canvas.width;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, size, ctx.canvas.height);
  const solid = solidOf(o.element);
  const proj = projectSolid(solid, o.pose, size, o.dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (o.element === "earth") drawEarth(ctx, solid, o, proj);
  else drawGlass(ctx, solid, o, proj);
};

/**
 * The crystal that draws a village quarter (`ElementKey` in `src/data/villagePlaces.ts`): ether is Aether's
 * dodecahedron; air keeps its own octahedron (`airOctahedron.ts`), so it has none here.
 */
export const crystalOfQuarter = (quarter: "ether" | "air" | "water" | "fire" | "earth"): CrystalElement | null =>
  quarter === "ether" ? "aether" : quarter === "air" ? null : quarter;
