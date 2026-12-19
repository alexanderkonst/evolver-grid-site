import { describe, expect, it } from "vitest";
import { clampToScreen, inkPath } from "@/lib/instrument/inkLine";

/**
 * Navigation instrument, WP5: the ink line's geometry (docs/specs/navigation-instrument/architecture.md §6).
 * Pure functions, no DOM. The lost trigger and its offer were removed in issue #653.
 */

describe("inkPath", () => {
  it("is one quadratic stroke from the start to a point just short of the target", () => {
    const { d, end } = inkPath({ x: 300, y: 700 }, { x: 100, y: 100 });
    expect(d).toMatch(/^M300 700 Q[\d. -]+ [\d. -]+ [\d. -]+ [\d. -]+$/);
    expect(Math.hypot(end.x - 100, end.y - 100)).toBeGreaterThan(5);
    expect(Math.hypot(end.x - 100, end.y - 100)).toBeLessThan(30);
  });

  it("a target on top of the start gives a path that does not blow up", () => {
    const { d, end } = inkPath({ x: 10, y: 10 }, { x: 10, y: 10 });
    expect(d).not.toMatch(/NaN/);
    expect(Number.isFinite(end.x) && Number.isFinite(end.y)).toBe(true);
  });
});

describe("clampToScreen", () => {
  const from = { x: 700, y: 900 };
  it("leaves an on-screen target alone", () => {
    expect(clampToScreen(from, { x: 300, y: 400 }, 768, 1024)).toEqual({ x: 300, y: 400 });
  });

  it("aims at an off-screen target along the same line of sight, inside the edge", () => {
    const to = { x: -50, y: 570 };
    const at = clampToScreen(from, to, 768, 1024);
    expect(at.x).toBeCloseTo(24);
    expect(at.y).toBeGreaterThan(570);
    expect(at.y).toBeLessThan(900);
    // Same direction as the target: the three points are collinear.
    const cross = (at.x - from.x) * (to.y - from.y) - (at.y - from.y) * (to.x - from.x);
    expect(Math.abs(cross)).toBeLessThan(1e-6);
  });

  it("handles a target straight above or below, and never returns NaN", () => {
    const up = clampToScreen(from, { x: 700, y: -500 }, 768, 1024);
    expect(up.x).toBeCloseTo(700);
    expect(up.y).toBeCloseTo(24);
    const same = clampToScreen(from, from, 768, 1024);
    expect(Number.isFinite(same.x) && Number.isFinite(same.y)).toBe(true);
  });
});
