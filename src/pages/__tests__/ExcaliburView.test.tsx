// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Judge FAIL row 28 (2026-12-26 21:25 MST) on /zone-of-genius/excalibur:
 * a guest reaches the same stone view (no sign-in redirect), the stone never waits behind a page loader,
 * the page has one H1, and «Create Offer» / «Back» speak RU and ES.
 * The shell, the stone section and the data loaders are stubbed: this test is about the page itself.
 */
const RU: Record<string, string> = {
  "zogEntry.excaliburEmptyTitle": "Пока нет твоего уникального предложения",
  "zogEntry.excaliburEmptyBody": "Создай своё предложение, чтобы увидеть его здесь.",
  "zogEntry.excaliburEmptyCreate": "Создать предложение",
  "zogEntry.excaliburEmptyBack": "Назад",
};
const ES: Record<string, string> = {
  "zogEntry.excaliburEmptyCreate": "Crear oferta",
  "zogEntry.excaliburEmptyBack": "Volver",
};
const state = vi.hoisted(() => ({
  lang: "ru",
  userId: null as string | null | undefined,
  loads: 0,
  offer: null as unknown,
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    i18n: { resolvedLanguage: state.lang, language: state.lang },
    t: (k: string) => (state.lang === "es" ? ES[k] : RU[k]) ?? k,
  }),
}));
vi.mock("@/components/game/GameShellV2", () => ({ default: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("@/components/excalibur/ExcaliburStoneSection", () => ({
  default: ({ titleAs = "h2" }: { titleAs?: "h1" | "h2" }) => {
    const T = titleAs;
    return (
      <section data-testid="excalibur-stone">
        <T>stone</T>
      </section>
    );
  },
}));
vi.mock("@/modules/zone-of-genius/ExcaliburDisplay", () => ({ default: () => <h1>offer</h1> }));
vi.mock("@/hooks/useSessionUserId", () => ({ useSessionUserId: () => state.userId }));
vi.mock("@/modules/zone-of-genius/saveToDatabase", () => ({
  loadSavedData: async () => {
    state.loads += 1;
    return { excalibur: state.offer };
  },
}));
vi.mock("@/lib/gameProfile", () => ({ getOrCreateGameProfileId: async () => "p1" }));
vi.mock("@/lib/saveResonanceRating", () => ({ saveResonanceRating: async () => {} }));

import ExcaliburView from "../ExcaliburView";

afterEach(() => {
  cleanup();
  state.lang = "ru";
  state.userId = null;
  state.loads = 0;
  state.offer = null;
});

const renderPage = () =>
  render(
    <MemoryRouter>
      <ExcaliburView />
    </MemoryRouter>,
  );

describe("ExcaliburView /zone-of-genius/excalibur", () => {
  it("a guest sees the stone and a sign-in note, and no profile is made for them", async () => {
    renderPage();
    expect(screen.getByTestId("excalibur-stone")).toBeTruthy();
    const note = screen.getByTestId("stone-guest-note");
    expect(note.textContent).toContain("Чтобы отметить знак, войди в аккаунт.");
    expect(note.querySelector("a")?.getAttribute("href")).toBe("/auth?redirect=%2Fzone-of-genius%2Fexcalibur");
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    await new Promise((r) => setTimeout(r, 0));
    expect(state.loads).toBe(0);
  });

  it("shows the stone at once while the session is still read, not a page loader", () => {
    state.userId = undefined;
    renderPage();
    expect(screen.getByTestId("excalibur-stone")).toBeTruthy();
    expect(screen.queryByTestId("stone-guest-note")).toBeNull();
  });

  it("a signed-in player with no offer: one H1, buttons in Russian", async () => {
    state.userId = "u1";
    renderPage();
    await waitFor(() => expect(screen.getByTestId("excalibur-offer-empty")).toBeTruthy());
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 2, name: RU["zogEntry.excaliburEmptyTitle"] })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Создать предложение" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Назад" })).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/Create Offer|\bBack\b/);
  });

  it("the buttons speak Spanish on /es", async () => {
    state.lang = "es";
    state.userId = "u1";
    renderPage();
    await waitFor(() => expect(screen.getByRole("button", { name: "Crear oferta" })).toBeTruthy());
    expect(screen.getByRole("button", { name: "Volver" })).toBeTruthy();
  });

  it("with an offer the offer carries the one H1 and the stone steps down to H2", async () => {
    state.userId = "u1";
    state.offer = { any: "offer" };
    renderPage();
    await waitFor(() => expect(screen.getByText("offer")).toBeTruthy());
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 2, name: "stone" })).toBeTruthy();
  });
});
