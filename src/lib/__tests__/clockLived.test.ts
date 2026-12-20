import { describe, expect, it } from "vitest";
import { getLunarState } from "@/lib/equilibrium-cycles";
import { inlayLit, moonLivedTurn, weekLivedTurn, yearLivedTurn } from "@/lib/clockLived";

/**
 * Clock B, L-12 (§0 of docs/specs/equilibrium/clock/README.md): in every cycle the lit part is the part LIVED since the cycle started.
 * Week from Monday 00:00 in the player's own zone (built in local time, so the tests hold in any zone), Moon from Intending (Fading Half,
 * the phase after Celebrating) at 12 o'clock, Year from the birthday.
 */
const local = (y: number, m: number, d: number, h = 0, min = 0, s = 0) => new Date(y, m - 1, d, h, min, s).getTime();

describe("L-12 Week: lived since Monday 00:00 in the player's own time zone", () => {
  it("Wednesday 12:00 local: Monday and Tuesday whole, Wednesday half, the rest dark", () => {
    const turn = weekLivedTurn(local(2026, 12, 16, 12, 0)); // 2026-12-16 is a Wednesday
    expect(turn).toBeCloseTo(2.5 / 7, 6);
    const lit = inlayLit(7, turn);
    expect(lit.slice(0, 2)).toEqual([1, 1]);
    expect(lit[2]).toBeCloseTo(0.5, 6);
    expect(lit.slice(3)).toEqual([0, 0, 0, 0]);
  });

  it("Sunday 23:59: six days whole and Sunday almost whole", () => {
    const turn = weekLivedTurn(local(2026, 12, 20, 23, 59)); // 2026-12-20 is a Sunday
    const lit = inlayLit(7, turn);
    expect(lit.slice(0, 6)).toEqual([1, 1, 1, 1, 1, 1]);
    expect(lit[6]).toBeGreaterThan(0.999);
    expect(lit[6]).toBeLessThan(1);
  });

  it("Monday 00:01: nothing lived yet, the first day just begun", () => {
    const turn = weekLivedTurn(local(2026, 12, 21, 0, 1)); // 2026-12-21 is a Monday
    const lit = inlayLit(7, turn);
    expect(lit[0]).toBeGreaterThan(0);
    expect(lit[0]).toBeLessThan(0.001);
    expect(lit.slice(1)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it("Monday 00:00 sharp is the zero of the week", () => {
    expect(weekLivedTurn(local(2026, 12, 21, 0, 0))).toBe(0);
  });
});

describe("L-12 Moon: lived since Intending (Fading Half), at 12 o'clock", () => {
  // Bisect the instant the engine's phase index changes, so the tests do not depend on a hard-coded date.
  const boundary = (from: number, to: number, indexBefore: number): number => {
    let lo = from;
    let hi = to;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (getLunarState(mid).segmentIndex === indexBefore) lo = mid;
      else hi = mid;
    }
    return hi;
  };
  // the first instant of the Last Quarter (engine index 6, Intending) after a known time, and of its neighbours
  const day = 86_400_000;
  const base = local(2026, 12, 1);
  let t = base;
  while (getLunarState(t).segmentIndex !== 5) t += day / 4; // Waning Gibbous · Celebrating
  const intendingStart = boundary(t, t + 6 * day, 5);
  const planningStart = boundary(intendingStart + day, intendingStart + 8 * day, 6);
  const planningEnd = boundary(planningStart + day, planningStart + 8 * day, 7);

  it("the start of Intending is the zero of the ring", () => {
    expect(getLunarState(intendingStart + 1000).segmentIndex).toBe(6);
    const turn = moonLivedTurn(intendingStart + 1000);
    expect(turn).toBeGreaterThanOrEqual(0);
    expect(turn).toBeLessThan(0.0005);
    expect(inlayLit(8, turn).every((v) => v < 0.01)).toBe(true);
  });

  it("mid Planning: Intending whole, Planning about half, the other six dark", () => {
    const mid = moonLivedTurn((planningStart + planningEnd) / 2);
    const lit = inlayLit(8, mid);
    expect(lit[0]).toBe(1);
    expect(lit[1]).toBeGreaterThan(0.3);
    expect(lit[1]).toBeLessThan(0.7);
    expect(lit.slice(2)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it("the end of Celebrating (the instant before Intending begins): all eight lit", () => {
    const turn = moonLivedTurn(intendingStart - 1000);
    expect(turn).toBeGreaterThan(0.9995);
    expect(inlayLit(8, turn).every((v) => v > 0.99)).toBe(true);
    expect(inlayLit(8, turn).slice(0, 7)).toEqual([1, 1, 1, 1, 1, 1, 1]);
  });
});

describe("L-15 Year: lived since the last birthday, from 12 o'clock", () => {
  it("birthday 1985-01-04 on 2026-12-19: about 95% lived", () => {
    const turn = yearLivedTurn(local(2026, 12, 19, 12, 0), "1985-01-04")!;
    expect(turn).toBeGreaterThan(0.94);
    expect(turn).toBeLessThan(0.96);
  });

  it("birthday 1985-01-04 on 2027-01-05: about 0% lived (the new year has just begun)", () => {
    const turn = yearLivedTurn(local(2027, 1, 5, 12, 0), "1985-01-04")!;
    expect(turn).toBeGreaterThanOrEqual(0);
    expect(turn).toBeLessThan(0.01);
  });

  it("on the birthday at 00:00 the Year is at the zero", () => {
    expect(yearLivedTurn(local(2027, 1, 4, 0, 0), "1985-01-04")).toBe(0);
  });

  it("no birthday (a guest) or a malformed one: nothing to light", () => {
    expect(yearLivedTurn(local(2026, 12, 19), null)).toBeNull();
    expect(yearLivedTurn(local(2026, 12, 19), "garbage")).toBeNull();
  });
});

describe("inlayLit", () => {
  it("whole past inlays 1, the current one by the fraction lived, the future 0; clamps outside 0..1", () => {
    expect(inlayLit(4, 0.375)).toEqual([1, 0.5, 0, 0]);
    expect(inlayLit(4, 0)).toEqual([0, 0, 0, 0]);
    expect(inlayLit(4, 1)).toEqual([1, 1, 1, 1]);
    expect(inlayLit(4, 2)).toEqual([1, 1, 1, 1]);
    expect(inlayLit(4, -1)).toEqual([0, 0, 0, 0]);
  });
});
