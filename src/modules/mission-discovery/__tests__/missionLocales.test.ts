import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";
import { MISSION_DISCOVERY_PROMPT } from "@/prompts";

/**
 * Issue #639, items 2 and 9: every Mission Discovery string is in en, es and ru, and the paste
 * placeholder names what the prompt really returns.
 */

type Tree = { [key: string]: string | Tree };
const catalogs = { en: en as unknown as Tree, es: es as unknown as Tree, ru: ru as unknown as Tree };

const at = (tree: Tree, path: string): unknown => path.split(".").reduce<unknown>((node, key) => (node as Tree | undefined)?.[key], tree);

const LANDING_KEYS = [
  "loading", "copiedDesc", "copyFailedTitle", "copyFailedDesc", "promptRegionLabel", "promptShowAll", "promptShowLess",
  "step1Desc", "step2Placeholder", "findMyMission", "findDisabledHint", "pasteProblemTitle", "pasteProblemDesc", "pasteProblemManual",
].map((k) => `missionLanding.${k}`);
const LOCKED_KEYS = ["eyebrow", "title", "line", "primary", "secondary", "loading"].map((k) => `missionLocked.${k}`);
const OUTRO_KEYS = ["done", "badge", "livesIn", "opened", "fallbackResult", "choiceQuestion", "choicePlaceholder"].map(
  (k) => `village.module.discover-mission.outro.${k}`,
);
const SHARED_OUTRO_KEYS = ["badgeLabel", "choiceButton", "choiceHint", "rateQ", "rateOf", "thanks", "back", "moreBelow"].map(
  (k) => `village.outro.${k}`,
);

describe("Mission Discovery strings (#639 items 2, 9)", () => {
  for (const lang of ["en", "es", "ru"] as const) {
    it(`${lang} has every landing, locked and outro string`, () => {
      for (const key of [...LANDING_KEYS, ...LOCKED_KEYS, ...OUTRO_KEYS, ...SHARED_OUTRO_KEYS]) {
        const value = at(catalogs[lang], key);
        expect(typeof value === "string" && value.trim().length > 0, `${lang}: ${key}`).toBe(true);
      }
    });

    it(`${lang}: the paste placeholder names the field the prompt returns, not a '1 sentence synthesis:' line`, () => {
      const placeholder = at(catalogs[lang], "missionLanding.step2Placeholder") as string;
      expect(placeholder).toContain("mission_one_sentence");
      expect(placeholder.toLowerCase()).not.toContain("1 sentence synthesis");
      expect(placeholder.toLowerCase()).not.toContain("síntesis en 1 frase");
    });

    it(`${lang}: step 1 sends the player to their own AI, not to the in-game one`, () => {
      const desc = at(catalogs[lang], "missionLanding.step1Desc") as string;
      expect(desc).not.toMatch(/My AI|Mi IA|Мой ИИ|Мой ии/);
    });

    it(`${lang}: the stale journey.discoverMission strings are gone`, () => {
      expect(at(catalogs[lang], "journey.discoverMission")).toBeUndefined();
    });
  }

  it("the prompt asks for the field the placeholder names", () => {
    expect(MISSION_DISCOVERY_PROMPT).toContain('"mission_one_sentence"');
  });
});
