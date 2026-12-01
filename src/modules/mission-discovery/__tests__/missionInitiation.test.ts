import { describe, it, expect } from "vitest";
import enAnswer from "./fixtures/answer.en.json";
import esAnswer from "./fixtures/answer.es.json";
import ruAnswer from "./fixtures/answer.ru.json";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";
import { resolveMissionSentence } from "../missionSynthesis";
import { pathHidesLogo, pathUsesLayoutShell } from "@/lib/shellRoutes";
import { buildMissionDiscoveryPrompt, MISSION_DISCOVERY_PROMPT } from "@/prompts";
import {
  draftKey,
  isEmptyDraft,
  isFocusStage,
  isMiss,
  parseDraft,
  skippedAnswers,
  stepOneFromReveal,
} from "../missionFlow";

/**
 * #640 Mission Discovery as an initiation: the parts that need no browser and no AI.
 * (Build DoD: one test answer JSON per language run through the parse; no paid AI call.)
 */

describe("answer JSON per language goes through the parse (no AI call)", () => {
  const cases = [
    ["en", enAnswer],
    ["es", esAnswer],
    ["ru", ruAnswer],
  ] as const;

  for (const [lang, fixture] of cases) {
    it(`${lang}: the pasted JSON gives its one sentence`, () => {
      expect(resolveMissionSentence(JSON.stringify(fixture))).toBe(fixture.mission_one_sentence);
    });
    it(`${lang}: the same JSON pretty-printed inside chat prose still parses`, () => {
      const raw = `Here is my read.\n\n\`\`\`json\n${JSON.stringify(fixture, null, 2)}\n\`\`\`\n`;
      expect(resolveMissionSentence(raw)).toBe(fixture.mission_one_sentence);
    });
  }

  it("ru: curly quotes and real line breaks in the strings (the Nov 10 bug class)", () => {
    const sentence = ruAnswer.mission_one_sentence;
    const raw = `{\n“mission_analysis”: “Первый абзац.\nВторой абзац.”,\n“mission_one_sentence”: “${sentence}”,\n}`;
    expect(resolveMissionSentence(raw)).toBe(sentence);
  });

  it("unparseable paste gives null (the page then toasts and opens the empty own-words field)", () => {
    const essay = "Первый абзац без структуры. ".repeat(20) + "\n\n" + "Второй абзац. Ещё одно предложение. ".repeat(20);
    expect(resolveMissionSentence(essay)).toBeNull();
  });
});

describe("MD6 the prompt carries step 1 and the player's words, with no example", () => {
  const full = buildMissionDiscoveryPrompt({
    topTalent: "I turn a founder's unfinished thoughts into a clear first move",
    shadow: "Giving so much clarity to others that I forget to ask for it myself",
    answers: ["Clear speech", "Because I was not heard", "That clarity needs more information"],
    language: "ru",
  });

  it("carries the saved top talent and shadow", () => {
    expect(full).toContain("I turn a founder's unfinished thoughts into a clear first move");
    expect(full).toContain("Giving so much clarity to others that I forget to ask for it myself");
  });
  it("carries the three answers in order, under their questions", () => {
    const a = full.indexOf("1. What I stand for: Clear speech");
    const b = full.indexOf("2. Why it matters to me: Because I was not heard");
    const c = full.indexOf("3. What the world believes that I know isn't true: That clarity needs more information");
    expect(a).toBeGreaterThan(-1);
    expect(b).toBeGreaterThan(a);
    expect(c).toBeGreaterThan(b);
  });
  it("keeps the lifelong-dedication definition and asks for the contrast of gift and shadow", () => {
    expect(full).toContain("lifelong dedication");
    expect(full).toMatch(/contrast of the gift and its shadow/);
  });
  it("asks the AI to answer in the player's language and keeps the JSON keys", () => {
    expect(full).toMatch(/in Russian/);
    expect(full).toContain('"mission_analysis"');
    expect(full).toContain('"mission_one_sentence"');
  });
  it("has no example: Sasha's own mission is gone", () => {
    expect(full).not.toMatch(/EXAMPLE/);
    expect(full).not.toContain("Assist humanity evolve");
    expect(full).not.toContain("civilizational");
    expect(MISSION_DISCOVERY_PROMPT).not.toContain("Assist humanity evolve");
  });
  it("skipped answers are left out, not written as blanks", () => {
    const p = buildMissionDiscoveryPrompt({ answers: ["", "Because it matters", "  "] });
    expect(p).toContain("1. Why it matters to me: Because it matters");
    expect(p).not.toContain("What I stand for:");
    expect(p).not.toContain("What the world believes");
  });
  it("without a player (no step 1, no answers) it is the bare prompt in English", () => {
    expect(MISSION_DISCOVERY_PROMPT).not.toContain("My top talent:");
    expect(MISSION_DISCOVERY_PROMPT).not.toContain("three questions");
    expect(MISSION_DISCOVERY_PROMPT).toMatch(/in English/);
  });
  it("an unknown language falls back to English", () => {
    expect(buildMissionDiscoveryPrompt({ language: "xx" })).toMatch(/in English/);
  });
});

describe("MD5 the draft survives a reload", () => {
  it("round-trips answers, paste and stage", () => {
    const d = parseDraft(JSON.stringify({ answers: ["a", "", "c"], pasted: "paste", stage: "q3" }));
    expect(d).toEqual({ answers: ["a", "", "c"], pasted: "paste", stage: "q3" });
  });
  it("a stage inside the reveal is not resumable: it comes back at the intro, never mid-reveal", () => {
    expect(parseDraft(JSON.stringify({ answers: ["a", "", ""], pasted: "p", stage: "sentence" })).stage).toBe("intro");
  });
  it("garbage gives the empty draft", () => {
    expect(isEmptyDraft(parseDraft("{not json"))).toBe(true);
    expect(isEmptyDraft(parseDraft(null))).toBe(true);
  });
  it("is stored per player", () => {
    expect(draftKey("u1")).not.toBe(draftKey("u2"));
  });
  it("reports which answers were skipped", () => {
    expect(skippedAnswers(["x", " ", ""])).toEqual([2, 3]);
  });
});

describe("MD4 focus, MD11/MD12 the rating rule", () => {
  it("focus from the Intro to the Outro; the returning player's saved card keeps the shell", () => {
    for (const s of ["intro", "q1", "q2", "q3", "prompt", "prepare", "sentence", "words"] as const) {
      expect(isFocusStage(s, false)).toBe(true);
    }
    expect(isFocusStage("saved", true)).toBe(true);
    expect(isFocusStage("saved", false)).toBe(false);
  });
  it("1–5 is the miss path, 6–10 offers the AI's words", () => {
    expect([1, 5].every(isMiss)).toBe(true);
    expect([6, 10].some(isMiss)).toBe(false);
  });
});

describe("MD4 the page owns its shell", () => {
  it("/mission-discovery is a shell holdout: the layout does not add a second, always-visible shell", () => {
    expect(pathUsesLayoutShell("/mission-discovery")).toBe(false);
    expect(pathHidesLogo("/mission-discovery")).toBe(true);
  });
});

describe("MD6 step 1 from a saved reveal", () => {
  it("reads the sentence, and flips the shadow to first person", () => {
    const r = stepOneFromReveal({
      bullseyeSentence: "I turn unfinished thoughts into a first move",
      vibrationalKey: { name: "Signal-to-Form Forging" },
      topTalentProfile: { top_shadow_one_sentence: "Forgetting to give yourself the clarity you give others" },
    });
    expect(r.topTalent).toBe("I turn unfinished thoughts into a first move");
    expect(r.shadow).toContain("myself");
    expect(r.shadow).not.toContain("yourself");
  });
  it("a legacy reveal with no sentence falls back to its name; nothing saved gives nulls", () => {
    expect(stepOneFromReveal({ vibrationalKey: { name: "✦ Signal-to-Form Forging" } }).topTalent).toBe("Signal-to-Form Forging");
    expect(stepOneFromReveal(null)).toEqual({ topTalent: null, shadow: null });
  });
});

describe("MD22 every new line exists in en, es and ru", () => {
  const keys = (o: Record<string, unknown>) => Object.keys(o).sort();
  it("missionFlow has the same keys in all three languages", () => {
    expect(keys(es.missionFlow)).toEqual(keys(en.missionFlow));
    expect(keys(ru.missionFlow)).toEqual(keys(en.missionFlow));
  });
  it("no new line is empty", () => {
    for (const lang of [en, es, ru]) for (const v of Object.values(lang.missionFlow)) expect(String(v).trim()).not.toBe("");
  });
  it("ru: Sasha's Russian words, verbatim", () => {
    expect(ru.missionFlow.q1).toBe("За что ты радеешь?");
    expect(ru.missionFlow.q2).toBe("Почему для тебя это важно?");
    expect(ru.missionFlow.q3).toBe("В чём заблуждается мир?");
    expect(ru.missionFlow.normalizing).toBe("Это не конец. Это только начало. Ты будешь находить всё более точные слова.");
  });
  it("en: the concept's lines, verbatim", () => {
    expect(en.missionFlow.consent).toBe(
      "You'll answer three short questions in your words, then your AI reads you. About 10 minutes. Stop anytime; nothing is lost.",
    );
    expect(en.missionFlow.normalizing).toBe("This isn't the end. It's only the beginning. You'll keep finding more precise words for it.");
    expect(en.matchCta.topTalent.primaryLabel).toBe("Discover your mission");
  });
  it("MD1: one name on the doors, in every language, and no false «1 minute»", () => {
    expect(es.matchCta.topTalent.primaryLabel).toBe("Descubre tu misión");
    expect(ru.matchCta.topTalent.primaryLabel).toBe("Открой свою миссию");
    for (const lang of [en, es, ru]) expect(lang.missionFlow.time).toMatch(/10/);
    expect(en.matchCta.topTalent.primaryLabel).not.toMatch(/minute/i);
  });
});
