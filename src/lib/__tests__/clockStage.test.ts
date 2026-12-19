import { describe, expect, it } from "vitest";
import {
  DEFAULT_STAGE_BG, DRIFT_EVERY_MS, DRIFT_MAX_PX, STAGE_BG_KEY, STAGE_CROWN_ROOM, STAGE_MARGIN_PX, STAGE_RESERVE_PX, STAGE_SIZE_CSS, STAGE_SIZE_FALLBACK_CSS, STAGE_TICK_MS,
  driftOffset, loadStageBg, nextStageBg, saveStageBg, stageSizeRules, type StageBg,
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

  it("the dial fits the stage's own box, not the window (issue #626)", () => {
    // container units: the stage's width and height, so an open menu (which narrows the pane) shrinks the dial with it
    expect(STAGE_SIZE_CSS).toContain("min(");
    expect(STAGE_SIZE_CSS).toContain("100cqw");
    expect(STAGE_SIZE_CSS).toContain("100cqh");
    expect(STAGE_SIZE_CSS).not.toContain("100vw");
    expect(STAGE_SIZE_CSS).not.toContain("100dvh");
    // minus margins on both sides, minus what the page keeps under the dial, divided by the view's outward growth (1 in views 1–2, 1.38 in view 3)
    expect(STAGE_SIZE_CSS).toContain(`2 * var(--stage-margin, ${STAGE_MARGIN_PX}px)`);
    expect(STAGE_SIZE_CSS).toContain("var(--stage-reserve");
    expect(STAGE_SIZE_CSS).toMatch(/\/ var\(--bc-grow, 1\)\)$/);
  });

  it("the same fit without container units draws on an iPad that has none (issue #652)", () => {
    // vw / vh / calc / min only, from the stage's measured width and the visible height; the same margins, reserve, crown room and growth
    expect(STAGE_SIZE_FALLBACK_CSS).toMatch(/^calc\(min\(/);
    expect(STAGE_SIZE_FALLBACK_CSS).not.toMatch(/cq[wh]|dvh|svh|lvh|:has/);
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-w, 100vw)");
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-vh, 100vh)");
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-top, 0px)");
    expect(STAGE_SIZE_FALLBACK_CSS).toContain(`2 * var(--stage-margin, ${STAGE_MARGIN_PX}px)`);
    expect(STAGE_SIZE_FALLBACK_CSS).toContain(`/ ${STAGE_CROWN_ROOM}`);
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-reserve");
    expect(STAGE_SIZE_FALLBACK_CSS).toMatch(/\/ var\(--bc-grow, 1\)\)$/);
    // the door (44 px) and the air above it are inside the reserve
    expect(STAGE_RESERVE_PX).toBeGreaterThanOrEqual(44 + 8);
  });

  it("the size rules: the fallback applies everywhere, the container-unit fit replaces it only inside @supports", () => {
    const rules = stageSizeRules();
    const at = rules.indexOf("@supports (width: 1cqw)");
    expect(at).toBeGreaterThan(0);
    const before = rules.slice(0, at);
    expect(before).toContain(`--bc-size:${STAGE_SIZE_FALLBACK_CSS}`);
    expect(before).not.toMatch(/cq[wh]/);
    expect(rules.slice(at)).toContain(`--bc-size:${STAGE_SIZE_CSS}`);
    expect(rules).toContain(".clock-stage .bio-clock{"); // on the clock itself, where --bc-grow lives
  });

  it("the crown's room: the dial is centred, the crown (3.8% of the dial) sticks out on one side, so the width leaves 2 × that", () => {
    const CROWN_OUT = 7.6 / 200; // CROWN.headX1 - 200 on the 200-unit dial (BiologicClock.test.tsx pins it)
    expect(STAGE_CROWN_ROOM).toBeGreaterThanOrEqual(1 + 2 * CROWN_OUT);
    expect(STAGE_SIZE_CSS).toContain(`/ ${STAGE_CROWN_ROOM}`);
  });
});
