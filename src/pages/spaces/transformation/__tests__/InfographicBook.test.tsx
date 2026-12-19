// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * #727: the Book reader. The shell is stubbed (it needs the whole game); what is tested is the page's own
 * contract: cuts, counts, search, links that reproduce a screen, the viewer's place in the whole.
 */
vi.mock("@/components/game/GameShellV2", () => ({ default: ({ children }: { children: ReactNode }) => <div>{children}</div> }));

import InfographicBookPage from "../InfographicBook";

const at = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <InfographicBookPage />
    </MemoryRouter>,
  );

afterEach(cleanup);

describe("InfographicBook reader", () => {
  it("opens on the main cut: 149 cards, five parts, every part a section", () => {
    at("/game/learn/book");
    expect(screen.getByTestId("book-counts").textContent).toBe("149 cards · 5 parts · 18 chapters");
    expect(document.querySelectorAll('[data-testid^="book-slot-part-"]')).toHaveLength(5);
    expect(screen.getByTestId("book-view-main").getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelectorAll('[data-testid^="book-card-"]')).toHaveLength(149);
  });

  it("offers the prisms 2, 3, 4, 6, 7, 12 as chips", () => {
    at("/game/learn/book");
    for (const n of ["2", "3", "4", "6", "7", "12"]) expect(screen.getByTestId(`book-view-${n}`)).toBeTruthy();
  });

  it.each([["2", 2], ["3", 3], ["4", 4], ["6", 6], ["7", 7], ["12", 12]])("view %s shows %i slots and still all 149 cards", (view, slots) => {
    at(`/game/learn/book?view=${view}`);
    expect(document.querySelectorAll('[data-testid^="book-slot-"]')).toHaveLength(slots);
    expect(document.querySelectorAll('[data-testid^="book-card-"]')).toHaveLength(149);
    expect(screen.getByTestId(`book-view-${view}`).getAttribute("aria-pressed")).toBe("true");
  });

  it("falls back to the main cut for an unknown view", () => {
    at("/game/learn/book?view=99");
    expect(document.querySelectorAll('[data-testid^="book-slot-part-"]')).toHaveLength(5);
  });

  it("a search link shows only the matching cards, and says so when nothing matches", () => {
    at("/game/learn/book?q=river");
    const results = screen.getByTestId("book-results");
    expect(within(results).getByTestId("book-card-B03")).toBeTruthy();
    expect(document.querySelectorAll('[data-testid^="book-slot-"]')).toHaveLength(0);
    cleanup();
    at("/game/learn/book?q=zzzzqq");
    expect(screen.getByTestId("book-results").textContent).toContain("Nothing matches");
  });

  it("typing in the search box finds cards", () => {
    at("/game/learn/book");
    fireEvent.change(screen.getByTestId("book-search"), { target: { value: "compass" } });
    expect(within(screen.getByTestId("book-results")).getByTestId("book-card-B01")).toBeTruthy();
  });

  it("a card link opens the viewer at its place in the whole", () => {
    at("/game/learn/book?card=A02");
    const pos = screen.getByTestId("book-viewer-position").textContent ?? "";
    expect(pos).toContain("Card 2 of 10 in this chapter");
    expect(pos).toContain("2 / 149 in the book");
    expect(screen.getByRole("button", { name: "Previous chapter" }).hasAttribute("disabled")).toBe(true);
  });

  it("the viewer follows the active cut", () => {
    at("/game/learn/book?view=4&card=A03");
    expect(screen.getByTestId("book-viewer-position").textContent).toContain("3 / 149 in cut 4: Know");
  });

  it("an unknown card opens no viewer", () => {
    at("/game/learn/book?card=nope");
    expect(screen.queryByTestId("book-viewer")).toBeNull();
  });

  it("stepping to the next card moves the position", () => {
    at("/game/learn/book?card=A01");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByTestId("book-viewer-position").textContent).toContain("2 / 149");
  });
});
