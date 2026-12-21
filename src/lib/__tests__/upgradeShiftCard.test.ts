import { describe, expect, it } from "vitest";
import { upgradeShiftCardSrc } from "../upgradeShiftCard";

// Roadmap row 6 (issue #759), judge pass 2026-12-19: the card carries its own words, so the page serves the card in the page's language.
describe("upgradeShiftCardSrc", () => {
  const en = "/infographics/book/see-yourself/uniqueness-visibility.png";
  const variant = (l: string) => `/infographics/zone-of-genius/uniqueness-visibility.${l}.png`;
  it("serves the Russian card for ru and the Spanish card for es", () => {
    expect(upgradeShiftCardSrc("ru")).toBe(variant("ru"));
    expect(upgradeShiftCardSrc("es")).toBe(variant("es"));
  });
  it("serves the English card for en, regional codes of en, and anything unknown", () => {
    expect(upgradeShiftCardSrc("en")).toBe(en);
    expect(upgradeShiftCardSrc("en-GB")).toBe(en);
    expect(upgradeShiftCardSrc("de")).toBe(en);
    expect(upgradeShiftCardSrc(undefined)).toBe(en);
  });
  it("reads a regional code by its language part", () => {
    expect(upgradeShiftCardSrc("ru-RU")).toBe(variant("ru"));
    expect(upgradeShiftCardSrc("es-MX")).toBe(variant("es"));
  });
});
