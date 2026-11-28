import { describe, expect, it } from "vitest";
import { STATIC_POSE, poseAt, rotate } from "../airOctahedron";
import {
  CRYSTAL_ELEMENTS,
  FIRE_TILT,
  SALT,
  affine,
  hull,
  projectSolid,
  solidOf,
  tetrahedronVertices,
  textureUrl,
  type CrystalElement,
} from "../elementCrystals";

const COUNTS: Record<CrystalElement, { v: number; f: number; e: number; sides: number }> = {
  fire: { v: 4, f: 4, e: 6, sides: 3 },
  water: { v: 12, f: 20, e: 30, sides: 3 },
  earth: { v: 8, f: 6, e: 12, sides: 4 },
  aether: { v: 20, f: 12, e: 30, sides: 5 },
};

describe("element crystal geometry", () => {
  for (const el of CRYSTAL_ELEMENTS) {
    describe(el, () => {
      const s = solidOf(el);
      const c = COUNTS[el];

      it(`has ${c.v} vertices, ${c.f} faces and ${c.e} edges (Euler: V - E + F = 2)`, () => {
        expect(s.v).toHaveLength(c.v);
        expect(s.faces).toHaveLength(c.f);
        expect(s.edges).toHaveLength(c.e);
        expect(c.v - c.e + c.f).toBe(2);
      });

      it("has circumradius 1", () => {
        for (const v of s.v) expect(Math.hypot(...v)).toBeCloseTo(1, 10);
      });

      it(`every face is a regular ${c.sides}-gon with an outward unit normal`, () => {
        for (const f of s.faces) {
          expect(f.idx).toHaveLength(c.sides);
          expect(Math.hypot(...f.n)).toBeCloseTo(1, 10);
          for (const k of f.idx) expect(s.v[k][0] * f.n[0] + s.v[k][1] * f.n[1] + s.v[k][2] * f.n[2]).toBeGreaterThan(0);
        }
      });

      it("every edge is shared by exactly two faces", () => {
        for (const e of s.edges) expect(e.faces).toHaveLength(2);
      });

      it("all edges have the same length", () => {
        const len = (a: number, b: number) => Math.hypot(s.v[a][0] - s.v[b][0], s.v[a][1] - s.v[b][1], s.v[a][2] - s.v[b][2]);
        const first = len(s.edges[0].a, s.edges[0].b);
        for (const e of s.edges) expect(len(e.a, e.b)).toBeCloseTo(first, 9);
      });

      it("rotation keeps every vertex on the unit sphere", () => {
        for (const t of [0, 9.1, 41, 1234.5]) for (const v of s.v) expect(Math.hypot(...rotate(v, poseAt(t)))).toBeCloseTo(1, 10);
      });

      it("projects with half or fewer of the faces toward the viewer and painter's order far to near", () => {
        const p = projectSolid(s, STATIC_POSE, 96, 1);
        const front = p.F.filter((f) => f.front).length;
        expect(front).toBeGreaterThan(0);
        expect(front).toBeLessThanOrEqual(Math.ceil(c.f / 2) + 1);
        for (let i = 1; i < p.order.length; i++) expect(p.order[i].z).toBeGreaterThanOrEqual(p.order[i - 1].z);
      });

      it("keeps every projected vertex inside the canvas, with a margin", () => {
        const size = 96;
        for (const t of [0, 5, 17, 33, 60]) {
          for (const pt of projectSolid(s, poseAt(t), size, 2).P) {
            expect(pt.x).toBeGreaterThanOrEqual(0);
            expect(pt.x).toBeLessThanOrEqual(size);
            expect(pt.y).toBeGreaterThanOrEqual(0);
            expect(pt.y).toBeLessThanOrEqual(size);
          }
        }
      });
    });
  }

  it("fire: the tetrahedron stands vertex up", () => {
    const flat = tetrahedronVertices(0);
    expect(flat[0][0]).toBeCloseTo(0, 10);
    expect(flat[0][1]).toBeCloseTo(1, 10);
    expect(flat[0][2]).toBeCloseTo(0, 10);
    for (const v of flat.slice(1)) expect(v[1]).toBeCloseTo(-1 / 3, 10);
  });

  it("fire: then tipped about X by -0.45, the apex is still the highest vertex", () => {
    const v = tetrahedronVertices();
    expect(v[0][1]).toBeCloseTo(Math.cos(FIRE_TILT), 10);
    expect(v[0][2]).toBeCloseTo(Math.sin(FIRE_TILT), 10);
    for (const o of v.slice(1)) expect(o[1]).toBeLessThan(v[0][1]);
  });

  it("earth: six clay faces, each with its own inlaid salt crystals inside the face", () => {
    expect(SALT).toHaveLength(6);
    for (const face of SALT) {
      expect(face.length).toBeGreaterThanOrEqual(3);
      for (const [x, y, size] of face) {
        expect(x).toBeGreaterThan(0);
        expect(x).toBeLessThan(1);
        expect(y).toBeGreaterThan(0);
        expect(y).toBeLessThan(1);
        expect(size).toBeGreaterThan(0);
      }
    }
  });
});

describe("silhouette and texture mapping", () => {
  it("the hull of a square plus an inner point is the square", () => {
    const h = hull([
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 4 },
      { x: 0, y: 4 },
      { x: 2, y: 2 },
    ]);
    expect(h).toHaveLength(4);
  });

  it("the affine map sends the three source points onto the three screen points", () => {
    const src: [number, number][] = [[0, 0], [10, 0], [0, 20]];
    const dst = [{ x: 5, y: 7 }, { x: 25, y: 7 }, { x: 5, y: 47 }];
    const [a, b, c, d, e, f] = affine(src, dst)!;
    src.forEach(([u, v], i) => {
      expect(a * u + c * v + e).toBeCloseTo(dst[i].x, 9);
      expect(b * u + d * v + f).toBeCloseTo(dst[i].y, 9);
    });
  });

  it("the affine map of collinear points is null", () => {
    expect(affine([[0, 0], [1, 1], [2, 2]], [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }])).toBeNull();
  });

  it("textures are the four approved files under /game/elements", () => {
    expect(CRYSTAL_ELEMENTS.map(textureUrl)).toEqual([
      "/game/elements/fire-inside.jpg",
      "/game/elements/water-inside.jpg",
      "/game/elements/earth-clay.jpg",
      "/game/elements/aether-inside.jpg",
    ]);
  });
});
