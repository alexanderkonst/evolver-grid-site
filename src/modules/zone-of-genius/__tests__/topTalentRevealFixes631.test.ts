import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";
import { cardTalents, cutTalent } from "../cardTalents";
import { clearRevealProgress, readRevealProgress, REVEAL_PROGRESS_TTL_MS, writeRevealProgress } from "../revealProgress";

/** #631: the reveal fixes after the live walk (2026-11-29). */

type Dict = Record<string, unknown>;
const at = (root: Dict, path: string): unknown => path.split(".").reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], root);

/** Every line the reveal shows, in the three languages (fix 2). */
const REVEAL_KEYS = [
  "topTalentReveal.prep1",
  "topTalentReveal.prep2",
  "topTalentReveal.prep3",
  "topTalentReveal.prep4",
  "topTalentReveal.landQuestion",
  "topTalentReveal.landScaleLabel",
  "topTalentReveal.scaleHigh",
  "topTalentReveal.scaleLow",
  "topTalentReveal.landConfirm",
  "topTalentReveal.bodyQuestion",
  "topTalentReveal.bodyChest",
  "topTalentReveal.bodyBelly",
  "topTalentReveal.bodyThroat",
  "topTalentReveal.bodyNowhere",
  "topTalentReveal.normalizing",
  "topTalentReveal.missLine",
  "topTalentReveal.ownWordsLabel",
  "topTalentReveal.ownWordsSave",
  "topTalentReveal.ownWordsSaved",
  "topTalentReveal.ownWordsError",
  "topTalentReveal.continue",
  "topTalentReveal.back",
  "zogEntry.promptScrollHint",
];

describe("Reveal copy exists in en, es and ru (fix 2)", () => {
  for (const key of REVEAL_KEYS) {
    it(key, () => {
      const e = at(en as Dict, key);
      const s = at(es as Dict, key);
      const r = at(ru as Dict, key);
      expect(typeof e, `en ${key}`).toBe("string");
      expect(typeof s, `es ${key}`).toBe("string");
      expect(typeof r, `ru ${key}`).toBe("string");
      expect((s as string).length, `es ${key} is empty`).toBeGreaterThan(0);
      expect((r as string).length, `ru ${key} is empty`).toBeGreaterThan(0);
      // A translation, not the English left in place.
      expect(s, `es ${key} is still English`).not.toBe(e);
      expect(r, `ru ${key} is still English`).not.toBe(e);
    });
  }

  it("the rating ends are the approved line, split in two (fix 3)", () => {
    const c = en.topTalentReveal as Record<string, string>;
    expect(`${c.scaleHigh} ${c.scaleLow}`).toBe(c.prep3);
  });

  it("the way on to the outro names the result, not «Continue» (fix 11)", () => {
    for (const lang of [en, es, ru]) {
      const c = lang.topTalentReveal as Record<string, string>;
      expect(c.continue).not.toMatch(/^(continue|continuar|продолжить)\.?$/i);
    }
  });

  it("the brand line has no space the card capture can drop (fix 10)", () => {
    for (const lang of [en, es, ru]) {
      const prefix = (lang.revelatoryHero as Record<string, string>).brandFooterPrefix;
      expect(prefix.endsWith(" "), "prefix must not end with a loose space: the space is set by layout").toBe(false);
    }
  });
});

describe("The card keeps the player's own words (fix 9)", () => {
  it("a compact form that only cuts the long form is kept", () => {
    expect(cardTalents({ top_three_talents: ["Sensing the unspoken thought", "a", "b"], top_three_talents_compact: ["Sensing the unspoken", "a", "b"] })).toEqual([
      "Sensing the unspoken",
      "a",
      "b",
    ]);
  });

  it("a compact form with new words is not used: the long form is cut instead", () => {
    const out = cardTalents({
      top_three_talents: [
        "Hearing what a founder cannot yet say, and giving it a shape they can use",
        "Softening the wound",
        "Blessing the threshold",
      ],
      top_three_talents_compact: ["Sensing the unspoken", "Softening the wound", "Blessing the threshold"],
    });
    expect(out[0]).toBe("Hearing what a founder cannot yet say");
    expect(out[1]).toBe("Softening the wound");
    expect(out[2]).toBe("Blessing the threshold");
  });

  it("every word of a result comes from the long form, in order", () => {
    const long = "Turning a messy pile of half-finished ideas into one clear next step for the person in front of me";
    const words = cutTalent(long).toLowerCase().split(/\s+/);
    const src = long.toLowerCase().split(/\s+/);
    let i = 0;
    for (const w of words) {
      i = src.indexOf(w, i);
      expect(i, `${w} is not in the long form after the previous word`).toBeGreaterThanOrEqual(0);
      i += 1;
    }
    expect(words.length).toBeLessThanOrEqual(7);
  });

  it("never ends on a dangling small word, never keeps a trailing mark", () => {
    expect(cutTalent("Helping people find the words for what they already know, and then some more words")).toBe("Helping people find the words for what");
    expect(cutTalent("Making things clear.")).toBe("Making things clear");
  });

  it("falls back to the compact form when there is no long form (older saves)", () => {
    expect(cardTalents({ top_three_talents_compact: ["Sensing the unspoken", "x", "y"] })).toEqual(["Sensing the unspoken", "x", "y"]);
    expect(cardTalents(undefined)).toBeUndefined();
  });
});

class MemoryStorage {
  private m = new Map<string, string>();
  getItem = (k: string) => this.m.get(k) ?? null;
  setItem = (k: string, v: string) => void this.m.set(k, v);
  removeItem = (k: string) => void this.m.delete(k);
}

describe("A reload mid-reveal resumes the reveal (fix 12)", () => {
  it("writes and reads the stage the player reached", () => {
    const s = new MemoryStorage();
    expect(readRevealProgress(s, 1000)).toBeNull();
    writeRevealProgress(s, { stage: "landed", rating: 8, body: "belly", unlocked: false }, 1000);
    expect(readRevealProgress(s, 2000)).toEqual({ stage: "landed", rating: 8, body: "belly", unlocked: false, at: 1000 });
    writeRevealProgress(s, { stage: "outro", rating: 8, body: "belly", unlocked: true }, 3000);
    expect(readRevealProgress(s, 4000)?.stage).toBe("outro");
  });

  it("forgets after it is cleared and after it is old", () => {
    const s = new MemoryStorage();
    writeRevealProgress(s, { stage: "sentence", rating: null, body: null, unlocked: false }, 1000);
    expect(readRevealProgress(s, 1000 + REVEAL_PROGRESS_TTL_MS + 1)).toBeNull();
    writeRevealProgress(s, { stage: "sentence", rating: null, body: null, unlocked: false }, 1000);
    clearRevealProgress(s);
    expect(readRevealProgress(s, 1001)).toBeNull();
  });

  it("ignores a damaged value", () => {
    const s = new MemoryStorage();
    s.setItem("ttt_reveal_progress_v1", "{nope");
    expect(readRevealProgress(s, 1)).toBeNull();
    s.setItem("ttt_reveal_progress_v1", JSON.stringify({ stage: "weird", at: 1 }));
    expect(readRevealProgress(s, 2)).toBeNull();
  });
});
