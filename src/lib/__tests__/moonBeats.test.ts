import { describe, expect, it } from "vitest";
import { MOON_BEATS, moonBeatFor } from "@/lib/moonBeats";
import { DIAL_SECTORS } from "@/lib/moonDial";

/**
 * Roadmap 4.3 (judge FAIL #4): one beat per Equilibrium phase, shown on the Village moon dial. The copy is Sasha's,
 * verbatim (2026-12-19 06:25 MST). Only Intending, Planning and Celebrating ask for an answer; 3–7 are offered.
 */
describe("the eight beats of the moon call", () => {
  it("has one beat per dial sector, in the cycle order, starting at Intending", () => {
    expect(DIAL_SECTORS.every((s) => !!moonBeatFor(s.name))).toBe(true);
    expect(DIAL_SECTORS.map((s) => s.label)).toEqual([
      "Intending", "Planning", "Clearing", "Resourcing", "Clarifying", "Prepping", "Harvesting", "Celebrating",
    ]);
  });

  it("carries Sasha's own words in Russian, verbatim", () => {
    const ru = DIAL_SECTORS.map((s) => moonBeatFor(s.name).prompt.ru);
    expect(ru).toEqual([
      "Какой фокус формируется на эту луну?",
      "Какие три ключевые стратегии проявляются?",
      "Что уходит, чтобы освободить место для большей версии меня?",
      "Какие ресурсы приходят?",
      "Так что же произойдет в этом лунном цикле?",
      "Что нужно приготовить чтобы успеть: инструменты, помощников, время?",
      "Как оптимально собрать плоды урожая этого цикла?",
      "Какой урожай принесла эта луна? Что я теперь могу?",
    ]);
  });

  it("asks for an answer only at Intending, Planning and Celebrating; the rest are offered and never nag", () => {
    expect(DIAL_SECTORS.filter((s) => moonBeatFor(s.name).asks).map((s) => s.label)).toEqual([
      "Intending", "Planning", "Celebrating",
    ]);
  });

  it("is said in EN, RU and ES, in plain words with no cheering", () => {
    for (const beat of Object.values(MOON_BEATS)) {
      for (const lang of ["en", "ru", "es"] as const) {
        expect(beat.prompt[lang].length).toBeGreaterThan(5);
        expect(beat.prompt[lang]).not.toMatch(/!|streak|XP|%|инициаци|ритуал|ritual/i);
      }
    }
  });
});
