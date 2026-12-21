import { describe, expect, it } from "vitest";
import { formatFmfDates, FMF_DATES } from "@/data/fmfSession";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";

/**
 * Row 27, judge FAIL 2026-12-20: after «Yes» the «Save your character» card and the FMF page body were English in RU and ES.
 * These keys exist in all three languages, and the RU and ES words are not the English ones.
 */
const leaves = (o: unknown, path = ""): [string, string][] =>
  typeof o === "string"
    ? [[path, o]]
    : o && typeof o === "object"
      ? Object.entries(o).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k))
      : [];

type Dict = { village: { guestSave: unknown }; fmfPage: unknown };
const LANGS = { ru, es } as unknown as Record<string, Dict>;
const SECTIONS: [string, (d: Dict) => unknown][] = [
  ["village.guestSave", (d) => d.village.guestSave],
  ["fmfPage", (d) => d.fmfPage],
];
// The same in every language: prices, brand names, the SEO title frame.
const SAME = /^(format\.0|priceLabel|seoTitle|distinctionLink|provisionalTag)$/;

describe("J8 words after «Yes»: save card and FMF page in RU and ES (row 27)", () => {
  for (const [name, pick] of SECTIONS) {
    const english = leaves(pick(en as unknown as Dict));
    for (const [lng, d] of Object.entries(LANGS)) {
      it(`${name}: ${lng} has every key and none is the English`, () => {
        const own = new Map(leaves(pick(d)));
        expect(own.size).toBe(english.length);
        for (const [key, value] of english) {
          expect(own.has(key), `${lng} ${name}.${key}`).toBe(true);
          if (!SAME.test(key) && !/^[^A-Za-zА-Яа-я]*$/.test(value)) {
            expect(own.get(key), `${lng} ${name}.${key} is still English`).not.toBe(value);
          }
        }
      });
    }
  }

  it("the outro link to FMF exists in en, ru and es", () => {
    for (const d of [en, ru, es]) expect(d.village.module.webinar.outro.nextLink).toBeTruthy();
  });

  it("FMF dates read in the reader's language; English is unchanged", () => {
    const d = FMF_DATES[0];
    expect(formatFmfDates(d)).toBe("Mon Dec 7 + Wed Dec 9, 2026");
    expect(formatFmfDates(d, "en-US")).toBe("Mon Dec 7 + Wed Dec 9, 2026");
    expect(formatFmfDates(d, "ru")).toMatch(/пн.*7.*дек.*ср.*9.*дек.*2026/);
    expect(formatFmfDates(d, "es")).toMatch(/lun.*7.*dic.*mi.*9.*dic.*2026/i);
  });
});
