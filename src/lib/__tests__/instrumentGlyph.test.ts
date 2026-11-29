import { describe, expect, it, vi } from "vitest";
import { VILLAGE_ELEMENTS, VILLAGE_PLACES } from "@/data/villagePlaces";
import { litQuarters } from "../quarters";
import type { PlaceStateName } from "../placeState";
import { GLINT_DOT, GLYPH_PX, INNER_BODY_PX, MOON_RADIUS, OCTAHEDRON, SPHERE_CENTER, SPHERE_RADIUS, innerBodies, liftAbove, moonCenter, moonLitPolygon } from "../instrument/glyph";
import { FACES, getFace, hasFace, registerFace, type FaceProps } from "../instrument/faces";

// The registry now imports the fire and earth faces (WP4), which read the save through the supabase client.
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

/** Place states in `VILLAGE_PLACES` order, with the given places open and the rest closed. */
const states = (open: string[]): PlaceStateName[] => VILLAGE_PLACES.map((p) => (open.includes(p.key) ? "open" : "closed"));

// The ritual still draws each body settling into its slot; the closed glyph itself no longer does.
describe("inner body slots", () => {
  it("DoD 2 · glyph shows lit quarters from litQuarters", () => {
    const lit = litQuarters(VILLAGE_PLACES, states(["oracle", "academy"]));
    expect(lit).toMatchObject({ air: true, fire: true, ether: false, water: false, earth: false });
    // Air is the crystal itself; fire is lit, so exactly one inner body, drawn as the fire tetrahedron.
    const bodies = innerBodies(lit);
    expect(bodies.map((b) => b.element)).toEqual(["fire"]);
    expect(bodies[0]).toMatchObject({ solid: "tetrahedron", color: "#ff9d78" });
  });

  it("DoD 2 · glyph shows nothing inside before any earthly quarter is lit", () => {
    expect(innerBodies(litQuarters(VILLAGE_PLACES, states(["oracle"])))).toEqual([]);
    expect(innerBodies(litQuarters(VILLAGE_PLACES, []))).toEqual([]);
  });

  it("DoD 2 · glyph grows as quarters light, in village order, one nested slot each", () => {
    const lit = litQuarters(VILLAGE_PLACES, states(["reception", "cafe", "academy", "market"]));
    const bodies = innerBodies(lit);
    expect(bodies.map((b) => b.element)).toEqual(["ether", "water", "fire", "earth"]);
    expect(bodies.map((b) => b.solid)).toEqual(["dodecahedron", "icosahedron", "tetrahedron", "cube"]);
    // Each solid is the quarter's own (one symbol, one meaning), in the quarter's own colour.
    for (const b of bodies) {
      const e = VILLAGE_ELEMENTS.find((x) => x.key === b.element)!;
      expect([b.solid, b.color]).toEqual([e.solid, e.color]);
    }
    // No two bodies share a slot, and every body stays inside the ring and the box.
    expect(new Set(bodies.map((b) => `${b.x},${b.y}`)).size).toBe(bodies.length);
    for (const b of bodies) {
      expect(Math.hypot(b.x, b.y) + INNER_BODY_PX / 2).toBeLessThan(SPHERE_RADIUS);
      expect(b.size).toBe(INNER_BODY_PX);
    }
  });
});

describe("glass sphere", () => {
  const vertices = [OCTAHEDRON.top, OCTAHEDRON.left, OCTAHEDRON.right, OCTAHEDRON.bottom];

  it("every outer octahedron vertex lies on the sphere", () => {
    for (const [x, y] of vertices) {
      expect(Math.abs(Math.hypot(x - SPHERE_CENTER.x, y - SPHERE_CENTER.y) - SPHERE_RADIUS)).toBeLessThan(0.1);
    }
  });

  it("the near vertex is inside it, and the sphere fits the canvas box", () => {
    const [fx, fy] = OCTAHEDRON.front;
    expect(Math.hypot(fx - SPHERE_CENTER.x, fy - SPHERE_CENTER.y)).toBeLessThan(SPHERE_RADIUS);
    expect(SPHERE_CENTER.x - SPHERE_RADIUS).toBeGreaterThanOrEqual(0);
    expect(SPHERE_CENTER.y + SPHERE_RADIUS).toBeLessThanOrEqual(GLYPH_PX);
  });

  it("the moon sits on the rim at the upper right (45°) and inside the box", () => {
    const { x, y } = moonCenter();
    expect(Math.hypot(x - SPHERE_CENTER.x, y - SPHERE_CENTER.y)).toBeCloseTo(SPHERE_RADIUS, 6);
    expect(x - SPHERE_CENTER.x).toBeCloseTo(SPHERE_CENTER.y - y, 6);
    expect(x).toBeGreaterThan(SPHERE_CENTER.x);
    expect(y).toBeLessThan(SPHERE_CENTER.y);
    expect(x + MOON_RADIUS).toBeLessThanOrEqual(GLYPH_PX);
    expect(y - MOON_RADIUS).toBeGreaterThanOrEqual(0);
    expect(MOON_RADIUS * 2).toBeLessThan(SPHERE_RADIUS);
  });

  it("the glint dot sits at the right vertex", () => {
    expect(Math.hypot(GLINT_DOT.cx - OCTAHEDRON.right[0], GLINT_DOT.cy - OCTAHEDRON.right[1])).toBeLessThan(1);
    expect(GLINT_DOT.cx + GLINT_DOT.r).toBeLessThanOrEqual(GLYPH_PX);
  });
});

describe("moon phase", () => {
  const maxX = (pts: [number, number][]) => Math.max(...pts.map((p) => p[0]));
  const minX = (pts: [number, number][]) => Math.min(...pts.map((p) => p[0]));

  it("draws nothing at the new moon and a full disc at the full moon", () => {
    expect(moonLitPolygon(0, 5)).toEqual([]);
    const full = moonLitPolygon(0.5, 5);
    expect(maxX(full)).toBeCloseTo(5, 5);
    expect(minX(full)).toBeCloseTo(-5, 5);
  });

  it("lights the right limb while waxing and the left while waning", () => {
    const waxing = moonLitPolygon(0.12, 5);
    const waning = moonLitPolygon(0.88, 5);
    expect(minX(waxing)).toBeGreaterThanOrEqual(-1e-9);
    expect(maxX(waning)).toBeLessThanOrEqual(1e-9);
  });

  it("is a crescent before the quarter and a gibbous after it", () => {
    const area = (pts: [number, number][]) => Math.abs(pts.reduce((a, p, i) => a + (p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1]), 0) / 2);
    const disc = Math.PI * 25;
    expect(area(moonLitPolygon(0.12, 5))).toBeLessThan(disc / 2);
    expect(area(moonLitPolygon(0.38, 5))).toBeGreaterThan(disc / 2);
    expect(area(moonLitPolygon(0.25, 5))).toBeCloseTo(disc / 2, 0);
  });
});

describe("faces registry", () => {
  const Dummy = (() => null) as unknown as (p: FaceProps) => null;

  it("has one slot per element, in village order; every slot but air is filled (water: WP3, fire and earth: WP4, ether: WP5; air registers in YourAiInstrument)", () => {
    expect(Object.keys(FACES)).toEqual(VILLAGE_ELEMENTS.map((e) => e.key));
    expect(Object.keys(FACES)).toEqual(["ether", "air", "water", "fire", "earth"]);
    for (const k of ["ether", "water", "fire", "earth"] as const) expect(hasFace(k)).toBe(true);
  });

  it("registering a face fills only that slot", () => {
    const registered = FACES.water.component;
    registerFace("water", Dummy);
    expect(getFace("water")).toBe(Dummy);
    expect(hasFace("water")).toBe(true);
    expect(hasFace("ether")).toBe(true);
    expect(getFace("ether")).not.toBe(Dummy);
    FACES.water.component = registered;
  });
});

describe("glyph keeps clear of content", () => {
  // The glyph at home on a 390x844 phone: bottom right, above the chat pill.
  const home = { left: 278, right: 382, top: 664, bottom: 768 };

  it("DoD 4 · stays home when nothing is in its corner", () => {
    expect(liftAbove(home, [])).toBe(0);
    // The village's next-move card sits lower on a tall screen: it ends above the glyph.
    expect(liftAbove(home, [{ left: 24, right: 366, top: 100, bottom: 400 }])).toBe(0);
    // A card in another column never moves it.
    expect(liftAbove(home, [{ left: 0, right: 200, top: 600, bottom: 840 }])).toBe(0);
  });

  it("DoD 4 · rises until its bottom edge is clear of the next-move card", () => {
    const card = { left: 24, right: 366, top: 602, bottom: 836 };
    const lift = liftAbove(home, [card]);
    expect(lift).toBeGreaterThan(0);
    expect(home.bottom - lift).toBeLessThanOrEqual(card.top);
    // And no further than needed: 8 px of air.
    expect(home.bottom - lift).toBe(card.top - 8);
  });

  it("DoD 4 · clears several elements, and never leaves the viewport", () => {
    const a = { left: 24, right: 366, top: 602, bottom: 836 };
    const b = { left: 300, right: 380, top: 480, bottom: 590 };
    const lift = liftAbove(home, [a, b]);
    expect(home.bottom - lift).toBeLessThanOrEqual(b.top);
    // A card that fills the screen cannot push the glyph past the top edge.
    const tall = { left: 0, right: 390, top: 0, bottom: 844 };
    expect(home.top - liftAbove(home, [tall])).toBeGreaterThanOrEqual(0);
  });
});
