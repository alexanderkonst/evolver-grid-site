// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MoonCallView } from "@/hooks/useMoonCall";
import { callItemFor } from "@/lib/moonCall";
import { EMPTY_LINE_KNOWN, buildLine } from "@/lib/uniquenessLine";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

/**
 * Roadmap 4.3: the moon call on the Quest Board. One step, one door, one «why now» line, two
 * answers; answered, it goes quiet and names the next moon. No XP, no counter, no streak.
 */

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: Record<string, string>) =>
      (opts?.defaultValue ?? key).replace(/\{\{(\w+)\}\}/g, (_, k: string) => opts?.[k] ?? ""),
    i18n: { resolvedLanguage: "en" },
  }),
}));

import MoonCallCard from "@/components/game/MoonCallCard";

const line = buildLine({ ...EMPTY_LINE_KNOWN, topTalent: "The Weaver", uniquenessPhrase: "I light coherence" }, "en");
const mission = line.find((n) => n.id === "mission")!;
const NEXT = Date.parse("2026-12-30T18:57:00Z");

const view = (over: Partial<MoonCallView> = {}): MoonCallView => ({
  rowId: "r1",
  item: callItemFor("line-mission")!,
  step: mission,
  answer: null,
  nextMoon: NEXT,
  ...over,
});

const renderCard = (call: MoonCallView, onAnswer = vi.fn()) => {
  render(
    <MemoryRouter>
      <MoonCallCard call={call} busy={false} onAnswer={onAnswer} />
    </MemoryRouter>,
  );
  return onAnswer;
};

afterEach(cleanup);

describe("MoonCallCard", () => {
  it("shows one step, one «why now» phrase from the line, and two answers", () => {
    renderCard(view({ why: "Your gift points to a mission." }));
    expect(screen.getByRole("heading", { name: mission.title })).toBeTruthy();
    expect(screen.getByText("Why now")).toBeTruthy();
    expect(screen.getByText("Your gift points to a mission.")).toBeTruthy();
    const take = screen.getByRole("link", { name: /I'll take it/ });
    expect(take.getAttribute("href")).toBe("/rite/mission"); // roadmap 4.2: the rite is the door
    expect(screen.getByRole("button", { name: "Later" })).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("Take and Later record the answer", () => {
    const onAnswer = renderCard(view());
    fireEvent.click(screen.getByRole("button", { name: "Later" }));
    expect(onAnswer).toHaveBeenCalledWith("later");
    fireEvent.click(screen.getByRole("link", { name: /I'll take it/ }));
    expect(onAnswer).toHaveBeenCalledWith("taken");
  });

  it("a catalog door shows its kind and title under the step", () => {
    renderCard(view({ item: callItemFor("info-S02")! }));
    expect(screen.getByText("Infographic")).toBeTruthy();
    expect(screen.getByText("Your genius points toward a mission")).toBeTruthy();
  });

  it("a catalog button shows its title without the internal word «Button»", () => {
    renderCard(view({ item: callItemFor("button-top-talent")! }));
    expect(screen.getByText("Discover your gift")).toBeTruthy();
    expect(screen.queryByText("Button")).toBeNull();
  });

  it("answered «later»: quiet, names the next moon, and Take edits the same answer", () => {
    const onAnswer = renderCard(view({ answer: "later" }));
    const status = screen.getByRole("status");
    expect(status.textContent).toMatch(/You put this call off/);
    expect(status.textContent).toMatch(/next moon/);
    expect(screen.queryByRole("button", { name: "Later" })).toBeNull();
    fireEvent.click(screen.getByRole("link", { name: /I'll take it/ }));
    expect(onAnswer).toHaveBeenCalledWith("taken");
  });

  it("answered «taken»: Open does not re-record, and «Later» is gone", () => {
    const onAnswer = renderCard(view({ answer: "taken" }));
    expect(screen.getByRole("status").textContent).toMatch(/You took this call/);
    fireEvent.click(screen.getByRole("link", { name: /Open/ }));
    expect(onAnswer).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Later" })).toBeNull();
  });

  it("with no model sentence, «why now» is this step's own «Когда» and «Стало»", () => {
    renderCard(view());
    const why = document.querySelector(".qb__call-why")!.textContent ?? "";
    expect(why).toContain(mission.when);
    expect(why).toContain(mission.now);
    expect(why).not.toMatch(/concrete action/);
  });

  it("two steps get two different fallback sentences", () => {
    const reveal = buildLine(EMPTY_LINE_KNOWN, "en").find((n) => n.id === "reveal")!;
    renderCard(view({ step: reveal }));
    const first = document.querySelector(".qb__call-why")!.textContent;
    cleanup();
    renderCard(view());
    expect(document.querySelector(".qb__call-why")!.textContent).not.toBe(first);
  });

  it("the page may name the call: the card then carries no second name", () => {
    render(
      <MemoryRouter>
        <MoonCallCard named call={view()} busy={false} onAnswer={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.queryByText("This moon's call")).toBeNull();
  });

  it("a step done this moon reads «Done» and asks nothing", () => {
    const done = buildLine({ ...EMPTY_LINE_KNOWN, topTalent: "W", uniquenessPhrase: "x", missionTitle: "y" }, "en").find(
      (n) => n.id === "mission",
    )!;
    renderCard(view({ step: done, answer: "taken" }));
    expect(screen.getByRole("status").textContent).toMatch(/Done this moon/);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("no points, XP, streak or counter on the card", () => {
    const { container } = render(
      <MemoryRouter>
        <MoonCallCard call={view()} busy={false} onAnswer={vi.fn()} />
      </MemoryRouter>,
    );
    expect(container.textContent ?? "").not.toMatch(/\bXP\b|points|streak|\d+\s*%/i);
  });
});

describe("«Не моё»: the third answer (roadmap 4.3, judge FAIL #4)", () => {
  it("an open call offers Take, Later and Not mine; Not mine records its answer", () => {
    const onAnswer = renderCard(view());
    expect(screen.getByRole("link", { name: /I'll take it/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Later" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Not mine" }));
    expect(onAnswer).toHaveBeenCalledWith("not_mine");
  });

  it("answered «not mine»: quiet, says so, names the next moon, and Take still changes the answer", () => {
    const onAnswer = renderCard(view({ answer: "not_mine" }));
    expect(screen.getByRole("status").textContent).toMatch(/You marked this call: not mine\./);
    expect(screen.getByRole("status").textContent).toMatch(/next moon/);
    expect(screen.queryByRole("button", { name: "Not mine" })).toBeNull();
    fireEvent.click(screen.getByRole("link", { name: /I'll take it/ }));
    expect(onAnswer).toHaveBeenCalledWith("taken");
  });

  it("carries «Не моё» in Russian and «No es mío» in Spanish", () => {
    expect(ru.moonCall.notMine).toBe("Не моё");
    expect(es.moonCall.notMine).toBe("No es mío");
    expect(en.moonCall.notMine).toBe("Not mine");
  });
});

describe("moonCall copy: EN, RU and ES carry the same keys", () => {
  it("every key exists in all three languages", () => {
    const keys = Object.keys(en.moonCall).sort() as (keyof typeof en.moonCall)[];
    expect(Object.keys(ru.moonCall).sort()).toEqual(keys);
    expect(Object.keys(es.moonCall).sort()).toEqual(keys);
    for (const k of keys) {
      expect(ru.moonCall[k], `ru ${k}`).toBeTruthy();
      expect(es.moonCall[k], `es ${k}`).toBeTruthy();
    }
    for (const { moonCall } of [en, ru, es]) {
      expect(moonCall.fallbackWhy).toContain("{{when}}");
      expect(moonCall.fallbackWhy).toContain("{{now}}");
    }
    expect(ru.moonCall.take).toBe("Взять");
    expect(ru.moonCall.next).toContain("{{date}}");
    expect(es.moonCall.next).toContain("{{date}}");
  });

  it("player copy never names the hidden initiation (Bar 3)", () => {
    for (const c of [en.moonCall, ru.moonCall, es.moonCall]) {
      expect(JSON.stringify(c)).not.toMatch(/initiat|инициац|посвящ|iniciaci/i);
    }
  });
});
