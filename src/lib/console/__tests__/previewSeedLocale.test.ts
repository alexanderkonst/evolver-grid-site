// @vitest-environment jsdom
// Judge 2026-12-21 06:20 MST, fix 3: the sample card text is in the player's language (EN, RU, ES).
import { beforeEach, describe, expect, it } from "vitest";
import { readChain, writeChain } from "../phoenixChain";
import { previewChainFor, seedPreviewChain } from "../previewSeed";
import { chainWith } from "./fixtures";

beforeEach(() => window.sessionStorage.clear());

const texts = (locale: "en" | "ru" | "es") => {
  const c = previewChainFor(locale);
  const g = c.cards[1]!.data as { goal: string; why: string[]; notThis: string };
  const k = c.cards[2]!.data as { case: string; risks: string[]; mistakes: { mistake: string; sign: string }[] };
  return [g.goal, ...g.why, g.notThis, k.case, ...k.risks, ...k.mistakes.flatMap((m) => [m.mistake, m.sign]), c.cards[1]!.full, c.cards[2]!.full];
};

describe("sample text by language", () => {
  it("RU has Cyrillic in every sample line and no English «Sample»", () => {
    for (const s of texts("ru")) {
      expect(s).toMatch(/[А-Яа-я]/);
      expect(s).not.toMatch(/Sample/);
    }
  });
  it("ES has no English «Sample» and no English sample sentence", () => {
    for (const s of texts("es")) {
      expect(s).not.toMatch(/Sample|Not a content|No audience|Too much|Price too low/);
    }
    expect(texts("es")[0]).toMatch(/^Ejemplo:/);
  });
  it("keeps the shape card 2 needs: three risks and exactly three mistakes, in every language", () => {
    for (const l of ["en", "ru", "es"] as const) {
      const k = previewChainFor(l).cards[2]!.data as { risks: string[]; mistakes: unknown[] };
      expect(k.risks).toHaveLength(3);
      expect(k.mistakes).toHaveLength(3);
    }
  });
});

describe("seeding follows the language", () => {
  it("seeds the language asked for", () => {
    expect(seedPreviewChain("ru")).toBe(true);
    expect((readChain(null).cards[1]!.data as { goal: string }).goal).toMatch(/^Пример:/);
  });
  it("re-seeds when the visitor switches language and the chain is still only the sample", () => {
    seedPreviewChain("en");
    expect(seedPreviewChain("es")).toBe(true);
    expect((readChain(null).cards[1]!.data as { goal: string }).goal).toMatch(/^Ejemplo:/);
    expect(seedPreviewChain("es")).toBe(false);
  });
  it("never touches a chain that holds a real card, whatever the language", () => {
    writeChain(null, chainWith(1, 2, 3));
    expect(seedPreviewChain("ru")).toBe(false);
    expect(Object.keys(readChain(null).cards)).toHaveLength(3);
  });
});
