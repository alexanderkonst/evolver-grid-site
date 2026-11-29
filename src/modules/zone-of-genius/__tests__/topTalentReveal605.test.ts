import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import { PREPARE_STARTS_S, prepareIndexAt } from "../AppleseedRitualLoading";
import { MISS_MAX, SENTENCE_HOLD_MS } from "../revealTiming";
import { useFocusMode, useIsFocusMode } from "@/lib/focusMode";

/** #605: the approved copy, word for word (Sasha 2026-11-28 15:17 MST). Any edit here needs his yes. */
describe("Top Talent reveal copy (#605)", () => {
  const c = en.topTalentReveal as Record<string, string>;

  it("the four prepare lines", () => {
    expect(c.prep1).toBe("Take one breath.");
    expect(c.prep2).toBe("You'll see one sentence.");
    expect(c.prep3).toBe("10 pierces your heart: a punch in the gut, or a relaxation in the belly. 1 is a complete miss.");
    expect(c.prep4).toBe("We're not looking for beautiful words. We're looking for the ones that are yours.");
  });

  it("the question, the normalizing line, the miss line, own words", () => {
    expect(c.landQuestion).toBe("How does this land?");
    expect(c.bodyQuestion).toBe("Where do you feel it?");
    expect([c.bodyChest, c.bodyBelly, c.bodyThroat, c.bodyNowhere]).toEqual(["chest", "belly", "throat", "nowhere"]);
    expect(c.normalizing).toBe("What we bring to others is often what's hardest for us. That's how it works.");
    expect(c.missLine).toBe("Thank you for the honesty. You don't have to take these words. You can make your own.");
    expect(c.ownWordsLabel).toBe("Say it in your own words");
  });
});

describe("Prepare lines follow the wait, one at a time", () => {
  it("each line takes over at its second and the last one stays", () => {
    expect(prepareIndexAt(0, 4)).toBe(0);
    expect(prepareIndexAt(PREPARE_STARTS_S[1] - 0.1, 4)).toBe(0);
    expect(prepareIndexAt(PREPARE_STARTS_S[1], 4)).toBe(1);
    expect(prepareIndexAt(PREPARE_STARTS_S[2], 4)).toBe(2);
    expect(prepareIndexAt(PREPARE_STARTS_S[3], 4)).toBe(3);
    expect(prepareIndexAt(600, 4)).toBe(3);
  });

  it("the longest line (3) gets the longest read before line 4", () => {
    expect(PREPARE_STARTS_S[3] - PREPARE_STARTS_S[2]).toBeGreaterThanOrEqual(8);
  });

  it("never points past the lines it was given", () => {
    expect(prepareIndexAt(600, 2)).toBe(1);
    expect(prepareIndexAt(600, 0)).toBe(0);
  });
});

describe("The pause and the miss path", () => {
  it("no buttons for 3 seconds", () => {
    expect(SENTENCE_HOLD_MS).toBe(3000);
  });
  it("1–5 is the miss path, 6–10 lands", () => {
    expect(MISS_MAX).toBe(5);
  });
});

describe("Focus mode store", () => {
  it("exports the two hooks the shell and the chat launcher use", () => {
    expect(typeof useFocusMode).toBe("function");
    expect(typeof useIsFocusMode).toBe("function");
  });
});
