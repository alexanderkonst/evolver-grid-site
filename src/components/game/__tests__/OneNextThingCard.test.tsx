// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CharacterSheetData } from "@/hooks/useCharacterSheet";
import type { CatalogItem } from "@/data/nextThingCatalog";

/**
 * Issue #739: the card shows one recommendation with the item's shift line as the reason and two
 * buttons, Take and Later. It renders nothing when there is no card, and shows no XP or counters.
 */

const state = vi.hoisted(() => ({
  card: null as null | { rowId: string; item: unknown; why: string },
  take: vi.fn(),
  later: vi.fn(),
}));

vi.mock("@/hooks/useOneNextThing", () => ({
  useOneNextThing: () => ({ card: state.card, busy: false, take: state.take, later: state.later }),
}));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: { defaultValue?: string }) => opts?.defaultValue ?? key,
    i18n: { resolvedLanguage: "en" },
  }),
}));

import OneNextThingCard from "@/components/game/OneNextThingCard";

const item: CatalogItem = {
  id: "info-S01",
  kind: "infographic",
  node: "T1",
  rank: 1,
  live: true,
  route: "/game/learn/book",
  title: { ru: "Ты не потерян", en: "You're not lost. You're unnamed." },
};

const renderCard = () =>
  render(
    <MemoryRouter>
      <OneNextThingCard sheet={{ userId: "u1" } as CharacterSheetData} />
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  state.card = null;
  state.take.mockClear();
  state.later.mockClear();
});

describe("OneNextThingCard", () => {
  it("renders nothing without a card", () => {
    const { container } = renderCard();
    expect(container.firstChild).toBeNull();
  });

  it("shows the kind, the title and the node's shift line as the reason", () => {
    state.card = { rowId: "r1", item, why: "" };
    renderCard();
    expect(screen.getByText("Infographic")).toBeTruthy();
    expect(screen.getByText("You're not lost. You're unnamed.")).toBeTruthy();
    expect(screen.getByText("I can name my gift in one sentence and recognize myself in it")).toBeTruthy();
  });

  it("shows the model's sentence above the shift line when there is one", () => {
    state.card = { rowId: "r1", item, why: "One sentence from the model." };
    renderCard();
    expect(screen.getByText("One sentence from the model.")).toBeTruthy();
  });

  it("has Take and Later and nothing that scores or compares", () => {
    state.card = { rowId: "r1", item, why: "" };
    const { container } = renderCard();
    fireEvent.click(screen.getByText("Later"));
    expect(state.later).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText(/Take/));
    expect(state.take).toHaveBeenCalledTimes(1);
    expect(container.textContent).not.toMatch(/XP|streak|\bpoints?\b|others/i);
  });
});
