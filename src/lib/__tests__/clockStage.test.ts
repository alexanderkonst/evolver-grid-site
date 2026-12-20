import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import {
  DRIFT_EVERY_MS, DRIFT_MAX_PX, STAGE_BGS, STAGE_BG_FOR_FINISH, STAGE_BG_WIDTHS, STAGE_CROWN_ROOM, STAGE_MARGIN_PX, STAGE_RESERVE_PX, STAGE_SIZE_CSS, STAGE_SIZE_FALLBACK_CSS, STAGE_TICK_MS,
  driftOffset, stageBgFor, stageBgSources, stageSizeRules,
} from "../clockStage";
// the three finishes (the clock's own list is not imported here: its module reaches Supabase, which needs a browser)
const FINISHES = ["wheel", "dry", "moonlit"] as const;

const stageFile = (name: string) => new URL(`../../../public/assets/equilibrium/stage/${name}`, import.meta.url);
const webpSize = (name: string): [number, number] => {
  const buf = readFileSync(stageFile(name));
  expect(buf.subarray(0, 4).toString()).toBe("RIFF");
  expect(buf.subarray(8, 12).toString()).toBe("WEBP");
  const kind = buf.subarray(12, 16).toString();
  if (kind === "VP8X") return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (kind === "VP8 ") return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  throw new Error(`unexpected webp kind ${kind}`);
};

describe("L-2 · three background pictures, one per theme (§0 L-2, Clock D)", () => {
  it("there are three: A moonlit night, B full-moon light, C pearl", () => {
    expect(STAGE_BGS).toEqual(["A", "B", "C"]);
  });

  it("one per theme: each of the three finishes has its own picture, and all three are used", () => {
    expect(Object.keys(STAGE_BG_FOR_FINISH).sort()).toEqual([...FINISHES].sort());
    expect(new Set(FINISHES.map(stageBgFor)).size).toBe(3);
    // Moonlit is the picture's theme and sits on the etalon picture's full-moon light
    expect(stageBgFor("moonlit")).toBe("B");
  });

  it("each background is a picture file (a w-srcset, portrait and landscape), not a CSS gradient", () => {
    for (const bg of STAGE_BGS) {
      const src = stageBgSources(bg);
      for (const set of [src.portrait, src.landscape]) {
        expect(set).not.toMatch(/gradient/);
        for (const entry of set.split(", ")) {
          const [url, w] = entry.split(" ");
          expect(url).toMatch(/^\/assets\/equilibrium\/stage\/stage-[abc]-(land|port)-\d+\.webp$/);
          expect(existsSync(new URL(`../../../public${url}`, import.meta.url))).toBe(true);
          // the `w` descriptor is the file's real width, so the browser's choice is honest
          expect(webpSize(url.split("/").pop()!)[0]).toBe(parseInt(w, 10));
        }
      }
      expect(existsSync(new URL(`../../../public${src.fallback}`, import.meta.url))).toBe(true);
    }
    expect(STAGE_BG_WIDTHS.land.length).toBeGreaterThan(1);
    expect(STAGE_BG_WIDTHS.port.length).toBeGreaterThan(1);
  });

  it("the old CSS-only gradients and the tap-to-cycle are gone (the picture follows the theme, not a stage tap)", () => {
    const src = readFileSync(new URL("../clockStage.ts", import.meta.url), "utf8");
    expect(src).not.toMatch(/STAGE_BG_CSS|radial-gradient|nextStageBg|loadStageBg|saveStageBg/);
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

  it("the crown's room: the dial is centred, the crown (5% of the dial) sticks out on one side, so the width leaves 2 × that", () => {
    const CROWN_OUT = 10 / 200; // CROWN.headX1 - 200 on the 200-unit dial (BiologicClock.test.tsx pins it)
    expect(STAGE_CROWN_ROOM).toBeGreaterThanOrEqual(1 + 2 * CROWN_OUT);
    expect(STAGE_SIZE_CSS).toContain(`/ ${STAGE_CROWN_ROOM}`);
  });
});
