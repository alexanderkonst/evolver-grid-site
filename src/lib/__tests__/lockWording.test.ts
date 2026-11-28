import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";
import { JOURNEY_MAIN } from "@/data/journeySequence";
import { FOUNDER_TOOL_OPENS_WHEN } from "@/data/founderTools";

/**
 * Issue #562 item 11: one wording for the same lock. «Your top talent is saved» is one lock; it reads «…saved to
 * your account» on the map tag, the place line, the room line and the journey step, in every language, so a player
 * never meets two phrasings of one condition (the roast found «saved» beside «saved to your account»).
 */
const LOCALES = {
  en: { data: en, lead: /Opens when your top talent is saved/, full: "Opens when your top talent is saved to your account" },
  es: { data: es, lead: /Se abre cuando tu talento principal está guardado/, full: "Se abre cuando tu talento principal está guardado en tu cuenta" },
  ru: { data: ru, lead: /Откроется, когда твой главный талант сохранён/, full: "Откроется, когда твой главный талант сохранён в аккаунте" },
} as const;

const strings = (o: unknown, path = ""): [string, string][] =>
  typeof o === "string"
    ? [[path, o]]
    : o && typeof o === "object"
      ? Object.entries(o).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k))
      : [];

describe("one wording for the top-talent lock", () => {
  for (const [lang, { data, lead, full }] of Object.entries(LOCALES)) {
    it(`${lang}: every line that names this lock says «${full}»`, () => {
      const lines = strings(data).filter(([, s]) => lead.test(s));
      expect(lines.length, "the locale holds these lines").toBeGreaterThan(5);
      const off = lines.filter(([, s]) => !s.startsWith(full));
      expect(off, "lines that word the same lock differently").toEqual([]);
    });
  }

  it("the English defaults in code say the same (journey step, founder tool)", () => {
    const mission = JOURNEY_MAIN.find((i) => i.id === "discover-mission");
    expect(mission?.lockedHint).toMatch(/^Opens when your top talent is saved to your account\./);
    expect(FOUNDER_TOOL_OPENS_WHEN["find-top-talent"]).toBe("Opens when your top talent is saved to your account.");
  });
});
