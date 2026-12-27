// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Roadmap 4.4. A player with reveal, myth and mission done sees those three lit, stands at «first
 * offer», and reads its «Стало: могу…». Nothing is counted: no percent, no XP, no streak.
 */

const sheet = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
  lang: "ru",
}));

vi.mock("@/hooks/useCharacterSheet", () => ({ useCharacterSheet: () => sheet.value }));
// The real locale files, so the test reads what a player reads (RU/ES/EN), not the English fallback.
vi.mock("react-i18next", async () => {
  const [ru, es, en] = await Promise.all([
    import("@/locales/ru/common.json"),
    import("@/locales/es/common.json"),
    import("@/locales/en/common.json"),
  ]);
  const files: Record<string, Record<string, unknown>> = { ru: ru.default, es: es.default, en: en.default };
  const pick = (key: string): string | undefined =>
    key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], files[sheet.lang]) as
      | string
      | undefined;
  return {
    useTranslation: () => ({
      t: (key: string, opts?: { defaultValue?: string }) => pick(key) ?? opts?.defaultValue ?? key,
      i18n: { resolvedLanguage: sheet.lang },
    }),
  };
});

import UniquenessLine from "@/components/path/UniquenessLine";

const base = {
  isLoading: false,
  loadFailed: false,
  retry: vi.fn(),
  topTalent: null,
  uniquenessPhrase: null,
  missionTitle: null,
  offerSaved: false,
  tagline: null,
};

const renderLine = (over: Record<string, unknown> = {}, lang = "ru") => {
  sheet.value = { ...base, ...over };
  sheet.lang = lang;
  return render(
    <MemoryRouter>
      <UniquenessLine />
    </MemoryRouter>,
  );
};

afterEach(cleanup);

describe("UniquenessLine", () => {
  it("lights reveal, myth and mission, stands at the first offer and reads its Стало", () => {
    const { container } = renderLine({
      topTalent: "Алхимик",
      uniquenessPhrase: "Я зажигаю первую искру",
      missionTitle: "Основатели, которые ждут",
    });
    const shown = container.querySelectorAll(".ul__node--shown");
    expect(shown).toHaveLength(3);
    expect(within(shown[0] as HTMLElement).getByText("Алхимик")).toBeTruthy();
    expect(within(shown[1] as HTMLElement).getByText("Я зажигаю первую искру")).toBeTruthy();

    const here = container.querySelectorAll(".ul__node--here");
    expect(here).toHaveLength(1);
    expect(here[0].getAttribute("aria-current")).toBe("step");
    expect(within(here[0] as HTMLElement).getByText(/Предложение одним дыханием/)).toBeTruthy();

    const panel = container.querySelector(".ul__here") as HTMLElement;
    expect(within(panel).getByText("Предложение одним дыханием")).toBeTruthy();
    expect(panel.textContent).toContain(
      "могу сказать одним дыханием, кому, какой сдвиг и в какой форме, и почувствовать «это моё»",
    );
  });

  it("shows the whole line: five segments, eight nodes", () => {
    const { container } = renderLine();
    expect(container.querySelectorAll(".ul__seg")).toHaveLength(5);
    expect(container.querySelectorAll(".ul__node")).toHaveLength(8);
  });

  it("counts nothing: no percent, no XP, no streak, no level", () => {
    const { container } = renderLine({ topTalent: "Алхимик" });
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/%|XP|streak|серия|уровень|level|очк/i);
  });

  it("never names the hidden initiation", () => {
    const { container } = renderLine({ topTalent: "x", uniquenessPhrase: "y", missionTitle: "z", offerSaved: true });
    expect(container.textContent ?? "").not.toMatch(/инициаци|посвящени|обряд|ритуал|initiation|ritual/i);
  });

  it("stands at Excalibur with the closed-hall line once the offer is saved", () => {
    const { container } = renderLine({ topTalent: "a", uniquenessPhrase: "b", missionTitle: "c", offerSaved: true });
    const panel = container.querySelector(".ul__here") as HTMLElement;
    expect(within(panel).getByText("Вытащить Excalibur")).toBeTruthy(); // the act ahead: the stone is still whole (judge FAIL #4)
    expect(panel.textContent).not.toContain("Excalibur вытащен");
    expect(panel.textContent).toContain("Открывается, когда меч вынут");
    expect(panel.querySelector("a")).toBeNull();
  });

  it("points the next step at the page that does it", () => {
    const { container } = renderLine({ topTalent: "a", uniquenessPhrase: "b" });
    const link = container.querySelector(".ul__here a") as HTMLAnchorElement;
    expect(link.getAttribute("href")).toBe("/rite/mission"); // roadmap 4.2: the mission is walked as a rite
  });

  it("roadmap 4.2: the sentence from the return sits on its node, in the player's words, with its date", () => {
    const { container } = renderLine({
      topTalent: "Мост",
      riteShifts: { myth: { text: "сказать, ради чего я работаю", at: "2026-12-22T10:00:00.000Z" } },
    });
    const myth = [...container.querySelectorAll(".ul__node")].find((n) => n.textContent?.includes("Известно, ради чего"))!;
    expect(myth.className).toContain("ul__node--shown");
    expect(myth.querySelector(".ul__said")?.textContent).toBe("Теперь я могу сказать, ради чего я работаю22 декабря");
    // The rite passed is the level passed: the player now stands at the mission, whose door is its rite.
    expect(container.querySelector(".ul__here")?.textContent).toContain("Известно, для кого");
    expect((container.querySelector(".ul__here a") as HTMLAnchorElement).getAttribute("href")).toBe("/rite/mission");
    expect(container.textContent ?? "").not.toMatch(/инициаци|посвящени|обряд|ритуал/i);
  });

  it("speaks Spanish and English from the same line", () => {
    const es = renderLine({ topTalent: "a", uniquenessPhrase: "b", missionTitle: "c" }, "es");
    expect(es.container.querySelector(".ul__here")?.textContent).toContain("puedo decir en un solo aliento");
    cleanup();
    const en = renderLine({ topTalent: "a", uniquenessPhrase: "b", missionTitle: "c" }, "en");
    expect(en.container.querySelector(".ul__here")?.textContent).toContain("I can say in one breath");
  });

  it("claims nothing while the save is unread", () => {
    const failed = renderLine({ loadFailed: true });
    expect(failed.container.querySelector(".ul__here")).toBeNull();
    expect(failed.container.querySelectorAll(".ul__node")).toHaveLength(0);
    expect(screen.getByRole("button")).toBeTruthy();
    cleanup();
    const loading = renderLine({ isLoading: true });
    expect(loading.container.querySelector("[aria-busy='true']")).not.toBeNull();
    expect(loading.container.querySelector(".ul__here")).toBeNull();
  });
});

/**
 * Judge FAIL #4: «Теперь я могу…» must be on /path. A myth or mission node whose rite is not walked yet says where the
 * player's own sentence will stand, and its door is the rite; once walked, the node holds the sentence itself.
 */
describe("the «Теперь я могу…» line on /path (judge FAIL #4)", () => {
  it.each([
    ["ru", "Теперь я могу…", "Здесь встанет твоя фраза после Возвращения."],
    ["en", "Now I can…", "Your sentence goes here after the Return."],
    ["es", "Ahora puedo…", "Aquí irá tu frase después del Regreso."],
  ])("%s: an unwalked myth and mission show the stem and lead to their rite", (lang, stem, where) => {
    const { container } = renderLine({ topTalent: "a" }, lang);
    for (const id of ["myth", "mission"]) {
      const hint = container.querySelector(`[data-rite-hint="${id}"]`) as HTMLAnchorElement | null;
      expect(hint, id).not.toBeNull();
      expect(hint!.textContent).toContain(stem);
      expect(hint!.textContent).toContain(where);
      expect(hint!.getAttribute("href")).toBe(`/rite/${id}`);
    }
    expect(container.querySelector('[data-rite-hint="reveal"]')).toBeNull();
  });

  it("a walked rite holds the player's own sentence instead of the hint", () => {
    const { container } = renderLine({
      topTalent: "a",
      riteShifts: { myth: { text: "сказать, ради чего я работаю", at: "2026-12-22T10:00:00.000Z" } },
    });
    expect(container.querySelector('[data-rite-hint="myth"]')).toBeNull();
    expect(container.textContent).toContain("Теперь я могу сказать, ради чего я работаю");
    expect(container.querySelector('[data-rite-hint="mission"]')).not.toBeNull();
  });
});
