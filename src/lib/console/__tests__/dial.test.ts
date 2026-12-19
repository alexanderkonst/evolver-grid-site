import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));

import { chainWith } from "./fixtures";
import { dialModel, stationAngle, stationPoint } from "../dial";

describe("Console dial model (docs/specs/console/visual-design-v0.md §6)", () => {
  it("a fresh chain: station 1 is the one lit next move, nothing is done, 2 to 5 are closed", () => {
    const m = dialModel(chainWith());
    expect(m.current).toBe(1);
    expect(m.done).toBe(0);
    expect(m.complete).toBe(false);
    expect(m.stations.map((s) => s.state)).toEqual(["current", "closed", "closed", "closed", "closed"]);
  });

  it("two cards in hand: 1 and 2 are lit, 3 is the next move, 4 and 5 are closed", () => {
    const m = dialModel(chainWith(1, 2));
    expect(m.current).toBe(3);
    expect(m.done).toBe(2);
    expect(m.stations.map((s) => s.state)).toEqual(["done", "done", "current", "closed", "closed"]);
  });

  it("all five cards: every station is lit, the needle rests on 5, the lap is whole", () => {
    const m = dialModel(chainWith(1, 2, 3, 4, 5));
    expect(m.current).toBe(5);
    expect(m.done).toBe(5);
    expect(m.complete).toBe(true);
    expect(m.stations.every((s) => s.state === "done")).toBe(true);
  });

  it("stations sit on the ring clockwise from the top, 72 degrees apart", () => {
    expect([1, 2, 3, 4, 5].map((id) => stationAngle(id as 1 | 2 | 3 | 4 | 5))).toEqual([0, 72, 144, 216, 288]);
    const top = stationPoint(1, 50, 50, 40);
    expect(top.x).toBeCloseTo(50, 5);
    expect(top.y).toBeCloseTo(10, 5);
    const right = stationPoint(2, 50, 50, 40); // 72° clockwise from the top: right of centre, above the middle
    expect(right.x).toBeGreaterThan(50);
    expect(right.y).toBeLessThan(50);
  });
});
