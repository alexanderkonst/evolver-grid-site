import { describe, expect, it } from "vitest";
import { segmentPoint, transitionOf, wedgePath, type Holomap } from "../holomapView";

describe("holomapView", () => {
  it("starts segment 0 at 12 o'clock", () => {
    const p = segmentPoint(0, 7, 100);
    expect(p.x).toBeCloseTo(0);
    expect(p.y).toBeCloseTo(-100);
  });
  it("draws a closed wedge for any n >= 2", () => {
    for (const n of [2, 5, 7, 16]) expect(wedgePath(0, n, 20, 100)).toMatch(/^M .* Z$/);
  });
  it("reads a transition from cells and shifts", () => {
    const m = {
      cells: { A: ["one", "two", "three"] },
      shifts: { A: ["one→two", "two→three"] },
    } as unknown as Holomap;
    expect(transitionOf(m, "A", 1)).toEqual({ from: "two", to: "three", shift: "two→three" });
  });
});
