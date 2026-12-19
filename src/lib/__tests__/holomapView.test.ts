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

import { childrenOf, readAddresses, REVEAL_STEPS, shockBoundaries, writeAddress } from "../holomapView";
describe("holomapView rungs 1-4", () => {
  it("places a 3-4 shock after the third segment", () => {
    expect(shockBoundaries([{ between: [3, 4], name: "Mi-Fa", meaning: "" }])[0].after).toBe(2);
  });
  it("finds children by parent", () => {
    expect(childrenOf([{ id: "a" }, { id: "b", parent: "a" }], "a").map((x) => x.id)).toEqual(["b"]);
  });
  it("has the 11 reveal steps", () => expect(REVEAL_STEPS).toHaveLength(11));
  it("stores and reads an address", () => {
    const mem: Record<string, string> = {};
    const s = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => void (mem[k] = v) };
    writeAddress(s, "transition", { stage: 2, lag: "Energy" });
    expect(readAddresses(s).transition).toEqual({ stage: 2, lag: "Energy" });
  });
});
