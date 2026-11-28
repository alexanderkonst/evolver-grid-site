import { describe, expect, it } from "vitest";
import {
  DEFAULT_STAGE_BG, DRIFT_EVERY_MS, DRIFT_MAX_PX, STAGE_BG_KEY, STAGE_SIZE_CSS, STAGE_TICK_MS,
  driftOffset, loadStageBg, nextStageBg, saveStageBg, type StageBg,
} from "../clockStage";

const memory = (initial: Record<string, string> = {}) => {
  const data = { ...initial };
  return {
    getItem: (k: string) => (k in data ? data[k] : null),
    setItem: (k: string, v: string) => { data[k] = v; },
    data,
  };
};

describe("clock stage backgrounds (spec «iPad clock stage», item 3)", () => {
  it("defaults to B, full-moon light", () => {
    expect(DEFAULT_STAGE_BG).toBe("B");
    expect(loadStageBg(memory())).toBe("B");
    expect(loadStageBg(null)).toBe("B");
  });

  it("a tap outside the dial cycles A → B → C → A", () => {
    expect(nextStageBg("A")).toBe("B");
    expect(nextStageBg("B")).toBe("C");
    expect(nextStageBg("C")).toBe("A");
  });

  it("remembers the choice under bioclock-stage-bg and ignores junk", () => {
    expect(STAGE_BG_KEY).toBe("bioclock-stage-bg");
    const store = memory();
    saveStageBg(store, "C");
    expect(store.data[STAGE_BG_KEY]).toBe("C");
    expect(loadStageBg(store)).toBe("C");
    expect(loadStageBg(memory({ [STAGE_BG_KEY]: "Z" }))).toBe("B");
  });

  it("survives a storage that throws (Safari private mode)", () => {
    const broken = { getItem: () => { throw new Error("denied"); }, setItem: () => { throw new Error("denied"); } };
    expect(loadStageBg(broken)).toBe("B");
    expect(() => saveStageBg(broken, "A" as StageBg)).not.toThrow();
  });
});

describe("clock stage timing and size (spec items 3, 6, 8)", () => {
  it("recomputes once a minute and drifts every 10 minutes by at most 2 px", () => {
    expect(STAGE_TICK_MS).toBe(60_000);
    expect(DRIFT_EVERY_MS).toBe(10 * 60_000);
    expect(DRIFT_MAX_PX).toBe(2);
  });

  it("drift stays within ±2 px on both axes", () => {
    for (const r of [0, 0.2, 0.5, 0.99, 1]) {
      const { x, y } = driftOffset(() => r);
      expect(Math.abs(x)).toBeLessThanOrEqual(2);
      expect(Math.abs(y)).toBeLessThanOrEqual(2);
    }
    expect(driftOffset(() => 0)).toEqual({ x: -2, y: -2 });
    expect(driftOffset(() => 1)).toEqual({ x: 2, y: 2 });
  });

  it("the dial is 92% of the shorter screen side, inside the safe area", () => {
    expect(STAGE_SIZE_CSS).toContain("min(");
    expect(STAGE_SIZE_CSS).toContain("100vw");
    expect(STAGE_SIZE_CSS).toContain("100dvh");
    expect(STAGE_SIZE_CSS).toContain("env(safe-area-inset-top");
    expect(STAGE_SIZE_CSS).toContain("0.92");
  });
});
