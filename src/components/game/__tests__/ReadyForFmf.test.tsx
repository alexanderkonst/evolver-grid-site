// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: { defaultValue?: string; date?: string }) =>
      (opts?.defaultValue ?? key).replace("{{date}}", opts?.date ?? ""),
    i18n: { language: "en" },
  }),
}));

import ReadyForFmf from "@/components/game/ReadyForFmf";
import { J8_NOT_YET_KEY, J8_WATCHED_KEY } from "@/data/j8Readiness";

const show = (onYes = vi.fn()) => {
  render(
    <MemoryRouter>
      <ReadyForFmf yesLabel="Yes, I am ready for FMF" onYes={onYes} />
    </MemoryRouter>,
  );
  return onYes;
};

describe("ReadyForFmf: J8 with no Sasha in the loop (roadmap row 27)", () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it("asks nothing until the talk is watched, then asks «Am I ready to commit to FMF?»", () => {
    show();
    expect(screen.queryByText("Am I ready to commit to FMF?")).toBeNull();
    fireEvent.click(screen.getByText(/I watched it/));
    expect(screen.getByText("Am I ready to commit to FMF?")).toBeTruthy();
    expect(window.localStorage.getItem(J8_WATCHED_KEY)).toBe("1");
  });

  it("Yes hands the victory to the quest", () => {
    window.localStorage.setItem(J8_WATCHED_KEY, "1");
    const onYes = show();
    fireEvent.click(screen.getByTestId("j8-yes"));
    expect(onYes).toHaveBeenCalledTimes(1);
  });

  it("Not yet keeps the door: no victory, the next moon is named, and the player can answer again", () => {
    window.localStorage.setItem(J8_WATCHED_KEY, "1");
    const onYes = show();
    fireEvent.click(screen.getByTestId("j8-not-yet-btn"));
    expect(onYes).not.toHaveBeenCalled();
    expect(window.localStorage.getItem(J8_NOT_YET_KEY)).toBeTruthy();
    expect(screen.getByTestId("j8-not-yet").textContent).toContain("The door stays open");
    fireEvent.click(screen.getByText("Answer again"));
    expect(screen.getByTestId("j8-yes")).toBeTruthy();
  });

  it("Ask My AI is always one tap away, and there is no calendar and no group call without a host", () => {
    show();
    const ask = screen.getByText(/Ask My AI anything about FMF/).closest("a");
    expect(ask?.getAttribute("href")).toBe("/game/your-ai");
    expect(document.querySelector('a[href*="cal.com"]')).toBeNull();
    expect(screen.queryByTestId("j8-group-call")).toBeNull();
  });
});
