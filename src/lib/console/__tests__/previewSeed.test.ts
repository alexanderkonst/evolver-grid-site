// @vitest-environment jsdom
// Judge 2026-12-21 fix 1: the mark and the rite can be seen live without a model call.
import { beforeEach, describe, expect, it } from "vitest";
import { readChain, writeChain } from "../phoenixChain";
import { PREVIEW_CHAIN, seedPreviewChain } from "../previewSeed";
import { chainWith } from "./fixtures";

beforeEach(() => window.sessionStorage.clear());

describe("preview seed", () => {
  it("writes two sample cards into an empty guest chain, so steps 1 and 2 are in hand", () => {
    expect(seedPreviewChain()).toBe(true);
    const c = readChain(null);
    expect(Object.keys(c.cards).sort()).toEqual(["1", "2"]);
    expect(PREVIEW_CHAIN.cards[1]?.full).toMatch(/Sample/);
  });
  it("never overwrites a chain that already holds a card", () => {
    writeChain(null, chainWith(1, 2, 3));
    expect(seedPreviewChain()).toBe(false);
    expect(Object.keys(readChain(null).cards)).toHaveLength(3);
  });
});
