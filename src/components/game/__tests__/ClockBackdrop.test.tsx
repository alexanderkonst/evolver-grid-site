// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import ClockBackdrop from "../ClockBackdrop";
import { FINISH_EVENT, FINISH_KEY } from "../BiologicClock";

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("L-2 · the backgrounds follow the theme and live on the stage and the product only (Clock D)", () => {
  it("Moonlit (the default) shows picture B; only that layer is on, only the pictures shown so far are loaded", () => {
    const { container } = render(<ClockBackdrop place="stage" />);
    const root = container.querySelector(".clock-backdrop")!;
    expect(root.getAttribute("data-finish")).toBe("moonlit");
    expect(root.getAttribute("data-bg")).toBe("B");
    expect(container.querySelector('[data-bg-layer="B"]')!.getAttribute("data-on")).toBe("true");
    expect(container.querySelector('[data-bg-layer="A"]')!.getAttribute("data-on")).toBe("false");
    expect(container.querySelectorAll("img")).toHaveLength(1); // A and C are not fetched until they are shown
    const img = container.querySelector("img")!;
    expect(img.getAttribute("src")).toContain("/assets/equilibrium/stage/stage-b-");
    expect(img.getAttribute("alt")).toBe("");
    expect(container.querySelector("picture")!.getAttribute("aria-hidden")).toBe("true");
  });

  it("the crown's finish change moves the picture: Moonlit → Wheel → Dry → Moonlit shows B → C → A → B, three different pictures", () => {
    const { container } = render(<ClockBackdrop place="product" />);
    const bgs: string[] = [];
    const root = () => container.querySelector(".clock-backdrop")!;
    bgs.push(root().getAttribute("data-bg")!);
    for (const finish of ["wheel", "dry", "moonlit"]) {
      act(() => {
        window.localStorage.setItem(FINISH_KEY, finish);
        window.dispatchEvent(new CustomEvent(FINISH_EVENT, { detail: finish }));
      });
      bgs.push(root().getAttribute("data-bg")!);
      expect(root().getAttribute("data-finish")).toBe(finish);
      expect(container.querySelector(`[data-bg-layer="${root().getAttribute("data-bg")}"]`)!.getAttribute("data-on")).toBe("true");
    }
    expect(bgs).toEqual(["B", "C", "A", "B"]);
    expect(new Set(bgs).size).toBe(3);
    expect(container.querySelectorAll("img")).toHaveLength(3); // all three have been shown, so all three are there for the cross-fade
  });

  it("portrait and landscape sources are w-srcsets of the real files", () => {
    const { container } = render(<ClockBackdrop place="stage" />);
    const [portrait, landscape] = [...container.querySelectorAll("source")];
    expect(portrait.getAttribute("media")).toBe("(orientation: portrait)");
    expect(portrait.getAttribute("srcset")).toMatch(/stage-b-port-800\.webp 800w, .*stage-b-port-1400\.webp 1400w/);
    expect(landscape.getAttribute("srcset")).toMatch(/stage-b-land-1600\.webp 1600w, .*stage-b-land-2880\.webp 2880w/);
    expect(landscape.getAttribute("sizes")).toBe("100vw");
  });

  it("never on the Village: its map is the background (no import of the backdrop in the village page or its watch)", () => {
    for (const f of ["../../../pages/Village.tsx", "../MoonDial.tsx", "../ProfileClock.tsx", "../BiologicClock.tsx"]) {
      expect(read(f), f).not.toMatch(/ClockBackdrop/);
    }
  });

  it("the stage and the product mount it, each once, beside a BiologicClock", () => {
    const stage = read("../../../pages/ClockStagePage.tsx");
    expect(stage.match(/<ClockBackdrop place="stage" \/>/g)).toHaveLength(1);
    expect(stage).toMatch(/<BiologicClock /);
    const product = read("../../../modules/equilibrium/EquilibriumV2Page.tsx");
    expect(product.match(/<ClockBackdrop place="product"[^>]*\/>/g)).toHaveLength(1);
    expect(product).toMatch(/<BiologicClock place="village"/);
  });
});
