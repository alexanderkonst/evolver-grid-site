// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import InstrumentGlyph from "../InstrumentGlyph";
import { CRYSTAL_RADIUS, GLINT_DOT, GLYPH_CENTER, GLYPH_PX, GLYPH_SIZE_FACTOR, OCTAHEDRON } from "@/lib/instrument/glyph";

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
  });

  it("only the octahedron floats: no sphere, no highlight, no moon (issue #653)", () => {
    const { container } = draw();
    expect(container.querySelector('[data-testid="instrument-glyph-sphere"]')).toBeNull();
    expect(container.querySelector('[data-testid="instrument-glyph-moon"]')).toBeNull();
    expect(container.querySelector('[data-testid="instrument-glyph-highlight"]')).toBeNull();
    expect(container.querySelector(".instrument-glyph-sweep")).toBeNull();
    // Nothing round is drawn: the faces, the cloud and the seams are all there is (the glint dot appears only on a glint).
    expect(svg(container).querySelectorAll("circle")).toHaveLength(0);
    expect(container.querySelectorAll("radialGradient")).toHaveLength(0);
    expect(svg(container).querySelectorAll('polygon[fill^="url("]')).toHaveLength(4);
  });

  it("is 25% smaller: the outer vertices sit at 0.75 of their old distance from the centre, and the tap target stays over 44 px", () => {
    expect(GLYPH_SIZE_FACTOR).toBe(0.75);
    expect(CRYSTAL_RADIUS).toBeCloseTo(41.5 * 0.75, 6);
    for (const [x, y] of [OCTAHEDRON.top, OCTAHEDRON.left, OCTAHEDRON.right, OCTAHEDRON.bottom]) {
      expect(Math.abs(Math.hypot(x - GLYPH_CENTER.x, y - GLYPH_CENTER.y) - CRYSTAL_RADIUS)).toBeLessThan(0.1);
    }
    const { container } = draw();
    const button = container.querySelector("button")!;
    expect(Number(button.style.width.replace("px", ""))).toBeGreaterThanOrEqual(44);
    expect(Number(button.style.height.replace("px", ""))).toBeGreaterThanOrEqual(44);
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
