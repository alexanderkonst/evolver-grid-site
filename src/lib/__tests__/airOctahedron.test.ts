import { describe, expect, it } from "vitest";
import {
  CRYSTAL_MAX_PX,
  CRYSTAL_MIN_PX,
  EDGE_ALPHA_FRONT,
  EDGE_WIDTH_FRONT,
  FACE_ALPHA,
  GLYPH_SEAM_ALPHA,
  GLYPH_SEAM_WIDTH,
  SKY_DEEP,
  SKY_LIGHT,
  SKY_MID,
  FRAME_MS,
  MAX_FPS,
  OCTAHEDRON_EDGES,
  OCTAHEDRON_FACES,
  OCTAHEDRON_SIZE_FACTOR,
  STATIC_POSE,
  crystalPx,
  frameGate,
  octahedronVertices,
  poseAt,
  projectEdges,
  projectFaces,
  rotate,
  shouldAnimate,
  skyToneAt,
} from "../airOctahedron";

describe("octahedron geometry", () => {
  it("has the exact vertices (±r,0,0), (0,±r,0), (0,0,±r)", () => {
    expect(octahedronVertices(2)).toEqual([
      [2, 0, 0],
      [-2, 0, 0],
      [0, 2, 0],
      [0, -2, 0],
      [0, 0, 2],
      [0, 0, -2],
    ]);
  });

  it("has 8 faces and 12 edges, and every edge joins two non-opposite vertices", () => {
    expect(OCTAHEDRON_FACES).toHaveLength(8);
    expect(OCTAHEDRON_EDGES).toHaveLength(12);
    for (const [a, b] of OCTAHEDRON_EDGES) expect(Math.floor(a / 2)).not.toBe(Math.floor(b / 2));
  });

  it("every face edge is one of the 12 edges", () => {
    const key = (a: number, b: number) => [a, b].sort().join("-");
    const edges = new Set(OCTAHEDRON_EDGES.map(([a, b]) => key(a, b)));
    for (const [a, b, c] of OCTAHEDRON_FACES) {
      expect(edges.has(key(a, b))).toBe(true);
      expect(edges.has(key(b, c))).toBe(true);
      expect(edges.has(key(a, c))).toBe(true);
    }
  });

  it("rotation keeps every vertex on the unit sphere", () => {
    for (const t of [0, 7.3, 40, 1234.5]) {
      for (const v of octahedronVertices(1)) {
        expect(Math.hypot(...rotate(v, poseAt(t)))).toBeCloseTo(1, 10);
      }
    }
  });

  it("projects faces far to near, with outward normals (half face the viewer)", () => {
    const faces = projectFaces(STATIC_POSE, 40, 48, 48);
    for (let i = 1; i < faces.length; i++) expect(faces[i].depth).toBeGreaterThanOrEqual(faces[i - 1].depth);
    // A convex solid: a face is front-facing exactly when its centroid is nearer than the centre.
    for (const f of faces) expect(f.normal[2] > 0).toBe(f.depth > 0);
    expect(faces.filter((f) => f.normal[2] > 0)).toHaveLength(4);
    for (const f of faces) for (const [x, y] of f.points) {
      expect(x).toBeGreaterThanOrEqual(8);
      expect(x).toBeLessThanOrEqual(88);
      expect(y).toBeGreaterThanOrEqual(8);
      expect(y).toBeLessThanOrEqual(88);
    }
  });
});

describe("motion", () => {
  it("starts from the still pose", () => {
    expect(poseAt(0)).toEqual(STATIC_POSE);
  });

  it("is slow: well under a quarter turn per second", () => {
    expect(poseAt(1).yaw - poseAt(0).yaw).toBeLessThan(Math.PI / 12);
  });

  it("shows different faces over time: the front face set changes through a turn", () => {
    const front = (t: number) =>
      projectFaces(poseAt(t), 1, 0, 0)
        .map((f, i) => ({ f, i }))
        .filter(({ f }) => f.normal[2] > 0.6)
        .map(({ f }) => f.normal.map((n) => n.toFixed(1)).join(","))
        .sort()
        .join("|");
    const seen = new Set([0, 5, 10, 15, 20, 25, 30, 35, 40].map(front));
    expect(seen.size).toBeGreaterThan(2);
  });
});

describe("performance budget", () => {
  it("caps the loop at 30 fps", () => {
    expect(MAX_FPS).toBe(30);
    // Simulate a 60 Hz and a 144 Hz display for one second: never more than 30 (+1 for the boundary) draws.
    for (const hz of [60, 120, 144, 240]) {
      let last = 0;
      let draws = 0;
      for (let now = 1000 / hz; now <= 1000; now += 1000 / hz) {
        const next = frameGate(now, last);
        if (next !== null) {
          last = next;
          draws++;
        }
      }
      expect(draws).toBeLessThanOrEqual(31);
      expect(draws).toBeGreaterThanOrEqual(25);
    }
    expect(FRAME_MS).toBeCloseTo(33.33, 1);
  });

  it("runs only when visible, panel closed and motion allowed", () => {
    expect(shouldAnimate({ hidden: false, panelOpen: false, reduced: false })).toBe(true);
    expect(shouldAnimate({ hidden: true, panelOpen: false, reduced: false })).toBe(false);
    expect(shouldAnimate({ hidden: false, panelOpen: true, reduced: false })).toBe(false);
    expect(shouldAnimate({ hidden: false, panelOpen: false, reduced: true })).toBe(false);
  });
});

describe("the etalon look: faces carry it, seams are hairline", () => {
  it("seams are hairline and faint, on the raised crystal and on the closed glyph", () => {
    expect(EDGE_ALPHA_FRONT).toBeLessThanOrEqual(0.2);
    expect(EDGE_WIDTH_FRONT).toBeLessThanOrEqual(0.75);
    expect(GLYPH_SEAM_ALPHA).toBeGreaterThanOrEqual(0.18);
    expect(GLYPH_SEAM_ALPHA).toBeLessThanOrEqual(0.22);
    expect(GLYPH_SEAM_WIDTH).toBe(0.5);
  });

  it("faces are near-opaque, so the back edges cannot show through", () => {
    expect(FACE_ALPHA).toBeGreaterThanOrEqual(0.85);
  });

  it("the sky tones run light, mid, deep, and a face takes the tone of how much it faces the light", () => {
    expect(skyToneAt(1)).toEqual(SKY_LIGHT);
    expect(skyToneAt(0.5)).toEqual(SKY_MID);
    expect(skyToneAt(0)).toEqual(SKY_DEEP);
    expect(skyToneAt(-3)).toEqual(SKY_DEEP);
    expect(skyToneAt(7)).toEqual(SKY_LIGHT);
    const between = skyToneAt(0.75);
    expect(between.from).not.toBe(SKY_LIGHT.from);
    expect(between.from).not.toBe(SKY_MID.from);
  });

  it("marks an edge as front only when it borders a face turned to the viewer: the still pose shows 9 of 12 (4 faces, 3 edges behind)", () => {
    expect(projectEdges(STATIC_POSE, 40, 48, 48).filter((e) => e.front)).toHaveLength(9);
    for (const t of [0, 5, 13, 29]) {
      const edges = projectEdges(poseAt(t), 40, 48, 48);
      expect(edges).toHaveLength(12);
      const front = edges.filter((e) => e.front);
      // 4 faces turn to the viewer: 8 or 9 edges border them, so 3 or 4 are behind and culled.
      expect(front.length).toBeGreaterThanOrEqual(8);
      expect(front.length).toBeLessThanOrEqual(9);
      // Every edge that is wholly behind the centre is hidden.
      for (const e of edges) if (e.depth < -0.5) expect(e.front).toBe(false);
    }
  });
});

/** A canvas context that records what is painted: fills with their gradient alpha, and strokes with width and colour. */
const recordingContext = () => {
  const strokes: { style: string; width: number; path: [number, number][] }[] = [];
  const fills: { fillStyle: unknown; path: [number, number][] }[] = [];
  const stops: { color: string }[] = [];
  let path: [number, number][] = [];
  const ctx = {
    fillStyle: "" as unknown,
    strokeStyle: "",
    lineWidth: 0,
    shadowBlur: 0,
    globalCompositeOperation: "source-over",
    clearRect() {},
    save() {},
    restore() {},
    clip() {},
    fillRect() {},
    beginPath() { path = []; },
    moveTo(x: number, y: number) { path.push([x, y]); },
    lineTo(x: number, y: number) { path.push([x, y]); },
    closePath() {},
    fill() { fills.push({ fillStyle: ctx.fillStyle, path: [...path] }); },
    stroke() { strokes.push({ style: ctx.strokeStyle, width: ctx.lineWidth, path: [...path] }); },
    createLinearGradient() { return { addColorStop(_o: number, color: string) { stops.push({ color }); } }; },
    createRadialGradient() { return { addColorStop() {} }; },
  };
  return { ctx: ctx as unknown as CanvasRenderingContext2D, strokes, fills, stops };
};

describe("drawOctahedron paints the etalon", () => {
  it("paints only the 4 front faces, near-opaque sky gradients, and only hairline front edges, no glow", async () => {
    const { drawOctahedron } = await import("@/components/game/AirOctahedron");
    const rec = recordingContext();
    drawOctahedron(rec.ctx, 96, STATIC_POSE);
    // 4 front faces, 2 gradient stops each, none transparent.
    expect(rec.fills).toHaveLength(4);
    expect(rec.stops).toHaveLength(8);
    for (const { color } of rec.stops) {
      const [, , , a] = color.match(/[\d.]+/g)!.map(Number);
      expect(a).toBeGreaterThanOrEqual(0.85);
    }
    // 9 front edges, each hairline and faint; the 3 back edges are not drawn.
    expect(rec.strokes).toHaveLength(9);
    for (const s of rec.strokes) {
      expect(s.width).toBeLessThanOrEqual(0.75);
      expect(Number(s.style.match(/[\d.]+\)$/)![0].replace(")", ""))).toBeLessThanOrEqual(0.2);
    }
    expect((rec.ctx as unknown as { shadowBlur: number }).shadowBlur).toBe(0);
    expect(rec.ctx.globalCompositeOperation).toBe("source-over");
  });
});

describe("the octahedron is 25% smaller (issue #653)", () => {
  it("draws at 0.75 of the old scale (box less 3 px) and keeps the box, so the tap target does not shrink", async () => {
    expect(OCTAHEDRON_SIZE_FACTOR).toBe(0.75);
    const { drawOctahedron } = await import("@/components/game/AirOctahedron");
    const extent = (scale?: number) => {
      const rec = recordingContext();
      drawOctahedron(rec.ctx, 96, STATIC_POSE, scale);
      const xs = rec.fills.flatMap((f) => f.path.map((p) => p[0]));
      return Math.max(...xs) - Math.min(...xs);
    };
    const old = extent(96 / 2 - 3);
    expect(extent()).toBeCloseTo(old * 0.75, 6);
  });
});

describe("crystalPx", () => {
  it("stays inside the clamp from a small phone to a large desktop", () => {
    for (const [w, h] of [[320, 568], [375, 667], [768, 1024], [1280, 800], [1920, 1080], [3840, 2160]]) {
      const px = crystalPx(w, h);
      expect(px).toBeGreaterThanOrEqual(CRYSTAL_MIN_PX);
      expect(px).toBeLessThanOrEqual(CRYSTAL_MAX_PX);
    }
  });

  it("follows the shorter side, so rotating a device does not change it", () => {
    expect(crystalPx(768, 1024)).toBe(crystalPx(1024, 768));
  });

  it("grows between phone and tablet, and never shrinks as the screen grows", () => {
    expect(crystalPx(768, 1024)).toBeGreaterThan(crystalPx(375, 667));
    expect(crystalPx(1920, 1080)).toBeGreaterThanOrEqual(crystalPx(1280, 800));
  });

  it("falls back to the minimum for a zero or broken viewport", () => {
    expect(crystalPx(0, 0)).toBe(CRYSTAL_MIN_PX);
    expect(crystalPx(NaN, 800)).toBe(CRYSTAL_MIN_PX);
  });
});
