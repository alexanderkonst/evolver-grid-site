// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

const LOCALES = { en, ru, es } as const;
let lang: keyof typeof LOCALES = "en";
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: { defaultValue?: string }) => {
      let node: unknown = LOCALES[lang];
      for (const part of key.split(".")) node = (node as Record<string, unknown> | undefined)?.[part];
      return typeof node === "string" ? node : opts?.defaultValue ?? key;
    },
    i18n: { language: lang, resolvedLanguage: lang },
  }),
}));

import MoonBeat from "@/components/game/MoonBeat";
import { MOON_BEATS } from "@/lib/moonBeats";
import { moonDialNow } from "@/lib/moonDial";

afterEach(() => {
  cleanup();
  lang = "en";
});

/** A moment in each phase: walk a day at a time through two months and keep the first hit of each phase. */
const MOMENTS = (() => {
  const out = new Map<string, number>();
  for (let d = 0; d < 60; d++) {
    const ms = Date.UTC(2026, 11, 1) + d * 86_400_000;
    const name = moonDialNow(ms).sector.name;
    if (!out.has(name)) out.set(name, ms);
  }
  return out;
})();

const at = (phase: string, l: keyof typeof LOCALES) => {
  lang = l;
  return render(
    <MemoryRouter>
      <MoonBeat now={MOMENTS.get(phase)} />
    </MemoryRouter>,
  );
};

describe("the moon dial shows tonight's beat (roadmap 4.3, judge FAIL #4)", () => {
  it.each([
    ["Planning", "en", "What focus is forming for this moon?"],
    ["Planting", "ru", "Какие три ключевые стратегии проявляются?"],
    ["Celebrating", "es", "¿Qué cosecha trajo esta luna? ¿Qué puedo hacer ahora?"],
  ] as const)("%s (%s): the prompt and one door to Equilibrium, where the answer is kept", (phase, l, prompt) => {
    expect(MOMENTS.has(phase)).toBe(true);
    const { container } = at(phase, l);
    expect(container.textContent).toContain(prompt);
    const door = screen.getByRole("link");
    expect(door.getAttribute("href")).toBe("/build/equilibrium");
    expect(door.textContent).toMatch(/Answer in Equilibrium|Ответить в Эквилибриуме|Responder en Equilibrio/);
  });

  it("offers beats 3–7 with no door and no field: they never nag", () => {
    for (const phase of ["Clearing", "Gathering", "Seeing", "Leading", "Harvesting"]) {
      const { container, unmount } = at(phase, "ru");
      expect(container.textContent).toContain(MOON_BEATS[phase as keyof typeof MOON_BEATS].prompt.ru);
      expect(screen.queryByRole("link")).toBeNull();
      expect(container.querySelector("input, textarea")).toBeNull();
      unmount();
    }
  });

  it("names the phase with the dial's own word, in the player's language", () => {
    const { container } = at("Planning", "ru");
    expect(container.querySelector(".vl-beat__phase")?.textContent).toBe(ru.village.dial.phase.Planning);
  });
});
