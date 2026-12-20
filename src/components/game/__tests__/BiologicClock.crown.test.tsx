// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2 } from "@/lib/equilibrium-cycles";
import { BiologicClockFace, CROWN, nextFinish, type Finish } from "../BiologicClock";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

// jsdom has no PointerEvent: a MouseEvent that keeps the coordinates and the pointer id is enough for the crown
if (typeof window.PointerEvent === "undefined") {
  class PointerEventShim extends MouseEvent {
    pointerId: number;
    constructor(type: string, init: MouseEventInit & { pointerId?: number } = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 0;
    }
  }
  (window as unknown as { PointerEvent: unknown }).PointerEvent = PointerEventShim;
}

const NOW = new Date(2026, 10, 21, 16, 38).getTime();

const setup = (opts: { finish?: Finish; reduced?: boolean; vibrate?: boolean } = {}) => {
  const vibrate = vi.fn();
  if (opts.vibrate !== false) Object.defineProperty(navigator, "vibrate", { value: vibrate, configurable: true });
  window.matchMedia = ((q: string) => ({ matches: !!opts.reduced && q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} })) as never;
  const onCycleFinish = vi.fn();
  const onAskBirthday = vi.fn(); // the dial's only tap since the view toggle went (L-11): a signed-in player with no birthday opens the prompt
  const parentClick = vi.fn();
  const view = render(
    <MemoryRouter>
      <div onClick={parentClick}>
        <BiologicClockFace
          cycles={getAllCyclesV2(NOW)} nowMs={NOW} birthday={null} size={300}
          finish={opts.finish ?? "moonlit"} onCycleFinish={onCycleFinish} onAskBirthday={onAskBirthday}
        />
      </div>
    </MemoryRouter>,
  );
  const crown = view.container.querySelector<HTMLButtonElement>("button.bio-clock__crown")!;
  const hit = view.container.querySelector(".bio-clock__crown-hit")!;
  const body = () => view.container.querySelector(".bio-clock__crown-body")!;
  return { ...view, crown, hit, body, vibrate, onCycleFinish, onAskBirthday, parentClick };
};

afterEach(() => cleanup());

// the crown's own pixels: a swipe steps once for every CROWN.dragStepPx it travels up or down
const X = 205;

describe("crown: tap, swipe, keyboard", () => {
  it("a tap on the crown switches the finish once; it is not the dial's tap and does not reach the page", () => {
    const { hit, onCycleFinish, onAskBirthday, parentClick } = setup();
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    expect(onAskBirthday).not.toHaveBeenCalled();
    expect(parentClick).not.toHaveBeenCalled();
  });

  it("a swipe down the crown steps once per drag step, and its closing click does not step again", () => {
    const { hit, onCycleFinish } = setup();
    const d = CROWN.dragStepPx;
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(hit, { clientX: X, clientY: 100 + d - 2, pointerId: 1 }); // not yet
    expect(onCycleFinish).not.toHaveBeenCalled();
    fireEvent.pointerMove(hit, { clientX: X, clientY: 100 + d + 2, pointerId: 1 }); // one step
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    fireEvent.pointerMove(hit, { clientX: X, clientY: 100 + 2 * d + 2, pointerId: 1 }); // another
    expect(onCycleFinish).toHaveBeenCalledTimes(2);
    fireEvent.pointerUp(hit, { clientX: X, clientY: 100 + 2 * d + 2, pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(2);
    // the next plain tap steps again
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 2 });
    fireEvent.pointerUp(hit, { clientX: X, clientY: 100, pointerId: 2 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(3);
  });

  it("a swipe up steps too (always to the next finish)", () => {
    const { hit, onCycleFinish } = setup();
    fireEvent.pointerDown(hit, { clientX: X, clientY: 120, pointerId: 1 });
    fireEvent.pointerMove(hit, { clientX: X, clientY: 120 - CROWN.dragStepPx - 2, pointerId: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
  });

  it("sideways movement alone is not a swipe", () => {
    const { hit, onCycleFinish } = setup();
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(hit, { clientX: X + 80, clientY: 103, pointerId: 1 });
    expect(onCycleFinish).not.toHaveBeenCalled();
  });

  it("Enter and Space on the focused crown (a native button click, detail 0) step, even right after a swipe", () => {
    const { crown, hit, onCycleFinish } = setup();
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(hit, { clientX: X, clientY: 100 + CROWN.dragStepPx + 2, pointerId: 1 });
    fireEvent.pointerUp(hit, { pointerId: 1 }); // the browser sent no click after this swipe
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    fireEvent.click(crown, { detail: 0 });
    expect(onCycleFinish).toHaveBeenCalledTimes(2);
    expect(crown.tagName).toBe("BUTTON");
    expect(crown.getAttribute("aria-label")).toBe("Clock finish: Moonlit clay. Tap for next");
  });

  it("the lit dots follow the finish (the active one and the one just left behind; the third is hollow); the label names it", () => {
    const litOf = (c: HTMLElement) =>
      [...c.querySelectorAll(".bio-clock__crown-point")].map((g) => `${g.getAttribute("data-finish-point")}:${g.getAttribute("data-lit")}:${g.classList.contains("is-active")}`);
    const first = setup({ finish: "wheel" });
    expect(litOf(first.container)).toEqual(["wheel:true:true", "dry:false:false", "moonlit:true:false"]);
    expect(first.crown.getAttribute("aria-label")).toBe("Clock finish: Wheel clay. Tap for next");
    cleanup();
    const next = setup({ finish: nextFinish("wheel") });
    expect(litOf(next.container)).toEqual(["wheel:true:false", "dry:true:true", "moonlit:false:false"]);
    expect(next.container.querySelector(".bio-clock__crown-point.is-active")!.getAttribute("data-finish-point")).toBe("dry");
    cleanup();
    const last = setup({ finish: "moonlit" });
    expect(litOf(last.container)).toEqual(["wheel:false:false", "dry:true:false", "moonlit:true:true"]); // the picture: top hollow, two lit
  });

  it("a press on the crown reaches the next finish and the dial's tap is not taken (the hit rect sits on the crown's side of the dial)", () => {
    const { hit, onCycleFinish, onAskBirthday } = setup();
    expect(Number(hit.getAttribute("x")) + Number(hit.getAttribute("width"))).toBeGreaterThanOrEqual(CROWN.headX1);
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    expect(onAskBirthday).not.toHaveBeenCalled();
  });

  it("pressing the crown sinks it; letting go brings it back", () => {
    const { hit, body } = setup();
    expect(body().classList.contains("is-pressed")).toBe(false);
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    expect(body().classList.contains("is-pressed")).toBe(true);
    fireEvent.pointerUp(hit, { pointerId: 1 });
    expect(body().classList.contains("is-pressed")).toBe(false);
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 2 });
    fireEvent.pointerCancel(hit, { pointerId: 2 });
    expect(body().classList.contains("is-pressed")).toBe(false);
  });

  it("a soft haptic click (vibrate 8) where supported", () => {
    const { hit, vibrate } = setup();
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(hit, { pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(vibrate).toHaveBeenCalledWith(8);
  });

  it("prefers-reduced-motion: the switch still happens, instantly, with no haptic", () => {
    const { hit, vibrate, onCycleFinish } = setup({ reduced: true });
    fireEvent.pointerDown(hit, { clientX: X, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(hit, { pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    expect(vibrate).not.toHaveBeenCalled();
  });

  it("a browser without vibrate does not break the tap", () => {
    // jsdom has no navigator.vibrate by default
    delete (navigator as unknown as Record<string, unknown>).vibrate;
    const { hit, onCycleFinish } = setup({ vibrate: false });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
  });
});
