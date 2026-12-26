// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * R4g (judge FAIL of row 4): a signed-out new player reaches the one stone and both rites.
 * The shell and the stone section are stubbed: this test is about the route's own content.
 */
const state = vi.hoisted(() => ({ lang: "en", userId: null as string | null | undefined }));

vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { resolvedLanguage: state.lang, language: state.lang }, t: (k: string) => k }) }));
vi.mock("@/components/game/GameShellV2", () => ({ default: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("@/components/excalibur/ExcaliburStoneSection", () => ({ default: () => <div data-testid="excalibur-stone" /> }));
vi.mock("@/hooks/useSessionUserId", () => ({ useSessionUserId: () => state.userId }));

import StonePage from "../StonePage";

afterEach(() => {
  cleanup();
  state.lang = "en";
  state.userId = null;
});

const renderPage = () =>
  render(
    <MemoryRouter>
      <StonePage />
    </MemoryRouter>,
  );

describe("StonePage /game/stone", () => {
  it("a guest sees the stone, a sign-in note and links to both rites", async () => {
    renderPage();
    expect(screen.getByTestId("excalibur-stone")).toBeTruthy();
    expect(screen.getByTestId("stone-guest-note")).toBeTruthy();
    await waitFor(() => {
      expect(document.querySelector('a[data-rite="myth"]')?.getAttribute("href")).toBe("/rite/myth");
      expect(document.querySelector('a[data-rite="mission"]')?.getAttribute("href")).toBe("/rite/mission");
    });
  });

  it("a signed-in player gets no guest note, the rites stay", () => {
    state.userId = "u1";
    renderPage();
    expect(screen.queryByTestId("stone-guest-note")).toBeNull();
    expect(document.querySelectorAll("a[data-rite]").length).toBe(2);
  });

  it("speaks the player's language: RU and ES titles, not English", () => {
    state.lang = "ru";
    renderPage();
    expect(screen.getByText("Два обряда")).toBeTruthy();
    cleanup();
    state.lang = "es";
    renderPage();
    expect(screen.getByText("Los dos ritos")).toBeTruthy();
  });
});
