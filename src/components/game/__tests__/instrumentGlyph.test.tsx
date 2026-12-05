// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import InstrumentGlyph from "../InstrumentGlyph";
import { GLINT_DOT, GLYPH_PX, MOON_RADIUS, OCTAHEDRON, SPHERE_CENTER, SPHERE_RADIUS, moonCenter } from "@/lib/instrument/glyph";

const ALL_LIT = { ether: true, air: true, water: true, fire: true, earth: true };

const draw = (glints = {}, carried = true) =>
  render(
    <InstrumentGlyph lit={ALL_LIT} glints={glints} carried={carried} open={false} reduced={false} label="My AI" onToggle={() => {}} onSwipeUp={() => {}} />,
  );

const svg = (c: HTMLElement) => c.querySelector('[data-testid="instrument-glyph-svg"]')!;

describe("closed glyph (#592)", () => {
  it("draws no element icons inside the octahedron, even with every quarter lit", () => {
    const { container } = draw();
    expect(svg(container).querySelectorAll("polyline")).toHaveLength(0);
    // Only the glass, the highlight and the moon are groups/circles besides the octahedron.
    expect(svg(container).querySelectorAll("g[transform]")).toHaveLength(1);
    expect(svg(container).querySelectorAll('g[data-testid="instrument-glyph-moon"]')).toHaveLength(1);
  });

  it("draws a transparent sphere centred on the octahedron, through its four vertices, with no ring or sweep", () => {
    const { container } = draw();
    const sphere = container.querySelector('[data-testid="instrument-glyph-sphere"]')!;
    expect(Number(sphere.getAttribute("cx"))).toBe(SPHERE_CENTER.x);
    expect(Number(sphere.getAttribute("cy"))).toBe(SPHERE_CENTER.y);
    expect(Number(sphere.getAttribute("r"))).toBe(SPHERE_RADIUS);
    expect(sphere.getAttribute("fill")).toMatch(/^url\(#.+-glass\)$/);
    expect(sphere.getAttribute("stroke")).toBe("white");
    expect(sphere.getAttribute("stroke-opacity")).toBe(".35");
    expect(sphere.getAttribute("stroke-width")).toBe(".75");
    for (const [x, y] of [OCTAHEDRON.top, OCTAHEDRON.left, OCTAHEDRON.right, OCTAHEDRON.bottom]) {
      expect(Math.abs(Math.hypot(x - SPHERE_CENTER.x, y - SPHERE_CENTER.y) - SPHERE_RADIUS)).toBeLessThan(0.1);
    }
    expect(container.querySelector(".instrument-glyph-sweep")).toBeNull();
    expect(svg(container).querySelectorAll("circle:not([data-testid])").length).toBe(1); // the moon disc only
    // The glass: a radial gradient, white 0.04 at the centre to 0.14 at the rim.
    const stops = container.querySelectorAll("radialGradient stop");
    expect(Array.from(stops).map((s) => s.getAttribute("stop-opacity"))).toEqual([".04", ".14"]);
    expect(Array.from(stops).every((s) => s.getAttribute("stop-color") === "white")).toBe(true);
  });

  it("paints the sphere before the octahedron and the highlight after it", () => {
    const { container } = draw();
    const kids = Array.from(svg(container).children);
    const at = (sel: string) => kids.findIndex((k) => k.matches(sel));
    const sphere = at('[data-testid="instrument-glyph-sphere"]');
    const faces = at("polygon");
    const highlight = at('[data-testid="instrument-glyph-highlight"]');
    expect(sphere).toBeGreaterThan(-1);
    expect(faces).toBeGreaterThan(sphere);
    expect(highlight).toBeGreaterThan(faces);
    const spec = container.querySelector('[data-testid="instrument-glyph-highlight"]')!;
    expect(spec.getAttribute("fill-opacity")).toBe(".35");
    expect(Number(spec.getAttribute("rx"))).toBeCloseTo(SPHERE_RADIUS * 0.35, 6);
    expect(Number(spec.getAttribute("ry"))).toBeCloseTo(SPHERE_RADIUS * 0.14, 6);
    // Upper left of the centre.
    expect(Number(spec.getAttribute("cx"))).toBeLessThan(SPHERE_CENTER.x);
    expect(Number(spec.getAttribute("cy"))).toBeLessThan(SPHERE_CENTER.y);
  });

  it("draws the octahedron by its faces: sky-tone gradient fills, hairline seams, no bright line", () => {
    const { container } = draw();
    const faces = Array.from(svg(container).querySelectorAll('polygon[fill^="url("]'));
    expect(faces).toHaveLength(4);
    for (const f of faces) expect(Number(f.getAttribute("fill-opacity"))).toBeGreaterThanOrEqual(0.85);
    // Four gradients, upper left lightest, lower right deepest, in the etalon's sky tones.
    const grads = Array.from(container.querySelectorAll("linearGradient"));
    expect(grads).toHaveLength(4);
    const colours = grads.map((g) => Array.from(g.querySelectorAll("stop")).map((s) => s.getAttribute("stop-color")));
    expect(colours[0]).toEqual(["#cfe3f3", "#9ec3e3"]);
    expect(colours[3]).toEqual(["#7fb0dc", "#3f7fc0"]);
    // One path draws every seam: hairline, faint, not the old bright 1px / .8 line.
    const seams = svg(container).querySelector("path")!;
    expect(seams.getAttribute("stroke-width")).toBe("0.5");
    const alpha = Number(seams.getAttribute("stroke-opacity"));
    expect(alpha).toBeGreaterThanOrEqual(0.18);
    expect(alpha).toBeLessThanOrEqual(0.22);
    expect(seams.getAttribute("filter")).toBeNull();
  });

  it("puts the moon on the rim at the upper right with a white-alpha stroke", () => {
    const { container } = draw();
    const moon = container.querySelector('[data-testid="instrument-glyph-moon"]')!;
    const { x, y } = moonCenter();
    expect(moon.getAttribute("transform")).toBe(`translate(${x} ${y})`);
    const disc = moon.querySelector("circle")!;
    expect(Number(disc.getAttribute("r"))).toBe(MOON_RADIUS);
    expect(disc.getAttribute("stroke")).toBe("white");
    expect(disc.getAttribute("stroke-opacity")).toBe(".5");
  });

  it("shows no dot when nothing glints", () => {
    const { container } = draw({});
    expect(container.querySelector('[data-testid="instrument-glyph-glint"]')).toBeNull();
    expect(container.querySelector("button")!.getAttribute("data-glints")).toBe("");
  });

  it("shows ONE dot at the right vertex when any element glints, and keeps data-glints", () => {
    const { container } = draw({ fire: true, water: true });
    const dots = container.querySelectorAll('[data-testid="instrument-glyph-glint"]');
    expect(dots).toHaveLength(1);
    const dot = dots[0];
    expect(Number(dot.getAttribute("cx"))).toBe(GLINT_DOT.cx);
    expect(Number(dot.getAttribute("cy"))).toBe(GLINT_DOT.cy);
    expect(dot.getAttribute("r")).toBe("3");
    expect(dot.getAttribute("fill")).toBe("#f2f6f8");
    expect(dot.getAttribute("stroke")).toBe("#0b0e13");
    expect(dot.getAttribute("class")).toContain("motion-safe:animate-pulse");
    expect(container.querySelector("button")!.getAttribute("data-glints")).toBe("fire,water");
    expect(GLINT_DOT.cx + GLINT_DOT.r).toBeLessThanOrEqual(GLYPH_PX);
  });
});
