// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import RabbitHole, { type HoleNode } from "../RabbitHole";

const root: HoleNode = {
  title: "Hero's Journey to a test shift",
  cards: [
    { title: "One", body: "first", kids: { title: "How one", cards: [{ title: "One A", action: { label: "Do it", href: "#x" } }] } },
    { title: "Two", body: "second", action: { label: "Press", href: "#y" } },
    { title: "Three", body: "third", action: { label: "Press", href: "#z" } },
  ],
};

afterEach(cleanup);

const setup = () =>
  render(
    <MemoryRouter>
      <RabbitHole id="h" root={root} />
    </MemoryRouter>,
  );

const tapTop = () => fireEvent.click(document.querySelector<HTMLButtonElement>(".hole__tap")!);

describe("RabbitHole (meta-template §9a)", () => {
  it("starts closed: the top card says tap to open, nothing is opened", () => {
    setup();
    expect(document.querySelectorAll(".hole__card.is-open")).toHaveLength(0);
    expect(document.querySelector(".hole__pill")?.textContent).toBe("Tap to open");
    expect(screen.getByText("0 of 3 opened")).toBeTruthy();
  });

  it("opens one card at a time, then the next on the next tap", () => {
    setup();
    tapTop();
    expect(document.querySelectorAll(".hole__card.is-open")).toHaveLength(1);
    tapTop();
    // the first card moved off (it stays opened, out of sight); the second is the top and still closed
    const cards = [...document.querySelectorAll(".hole__card")];
    expect(cards[0].classList.contains("is-open")).toBe(true);
    expect(cards[1].classList.contains("is-open")).toBe(false);
    expect(cards[2].classList.contains("is-open")).toBe(false);
    expect(screen.getByText("1 of 3 opened")).toBeTruthy();
    tapTop();
    expect(screen.getByText(/Tap the card for the next one · 2 of 3/)).toBeTruthy();
  });

  it("shows at most four cards in the stack", () => {
    const many: HoleNode = { title: "t", cards: Array.from({ length: 7 }, (_, i) => ({ title: `c${i}`, body: "b", action: { label: "a", href: "#a" } })) };
    render(<MemoryRouter><RabbitHole id="m" root={many} /></MemoryRouter>);
    const visible = [...document.querySelectorAll<HTMLElement>(".hole__card")].filter((el) => el.style.opacity === "1");
    expect(visible).toHaveLength(4);
  });

  it("a card with a deeper stack opens into it, and the way back works", () => {
    setup();
    tapTop();
    fireEvent.click(screen.getByText("Go deeper ↓"));
    expect(screen.getByText("One A")).toBeTruthy();
    expect(screen.queryByText("Two")).toBeNull();
    fireEvent.click(screen.getByText("Back"));
    expect(screen.getByText("Two")).toBeTruthy();
  });

  it("the end of a stack starts over", () => {
    setup();
    for (let i = 0; i < 5; i++) tapTop(); // open, next, open, next, open: the last card is open
    expect(screen.getByText("Last card · tap to start over")).toBeTruthy();
    tapTop();
    expect(screen.getByText("0 of 3 opened")).toBeTruthy();
  });

  it("cards that are not on top are hidden from assistive tech", () => {
    setup();
    const cards = [...document.querySelectorAll(".hole__card")];
    expect(cards[0].getAttribute("aria-hidden")).toBeNull();
    expect(cards[1].getAttribute("aria-hidden")).toBe("true");
  });
});
