// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2 } from "@/lib/equilibrium-cycles";
import { BiologicClockFace, angleDelta, bezelAngle, nextFinish, type Finish } from "../BiologicClock";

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

// jsdom has no PointerEvent: a MouseEvent that keeps the coordinates and the pointer id is enough for the bezel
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
  const onCycleView = vi.fn();
  const parentClick = vi.fn();
  const view = render(
    <MemoryRouter>
      <div onClick={parentClick}>
        <BiologicClockFace
          cycles={getAllCyclesV2(NOW, "1985-01-04")} nowMs={NOW} birthday="1985-01-04" size={300}
          finish={opts.finish ?? "moonlit"} onCycleFinish={onCycleFinish} onCycleView={onCycleView}
        />
      </div>
    </MemoryRouter>,
  );
  const bezel = view.container.querySelector<HTMLButtonElement>("button.bio-clock__bezel")!;
  // a 200 x 200 box at the origin: the dial's centre is (100, 100), so 3 o'clock is (200, 100)
  bezel.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 200, right: 200, bottom: 200, x: 0, y: 0, toJSON() {} });
  const hit = view.container.querySelector(".bio-clock__bezel-hit")!;
  return { ...view, bezel, hit, vibrate, onCycleFinish, onCycleView, parentClick };
};

afterEach(() => cleanup());

describe("bezel geometry helpers", () => {
  it("angles run clockwise from 12 o'clock; deltas take the short way round", () => {
    expect(bezelAngle(100, 100, 100, 0)).toBeCloseTo(0, 6);
    expect(bezelAngle(100, 100, 200, 100)).toBeCloseTo(90, 6);
    expect(bezelAngle(100, 100, 100, 200)).toBeCloseTo(180, 6);
    expect(bezelAngle(100, 100, 0, 100)).toBeCloseTo(270, 6);
    expect(angleDelta(350, 10)).toBeCloseTo(20, 6);
    expect(angleDelta(10, 350)).toBeCloseTo(-20, 6);
    expect(angleDelta(90, 100)).toBeCloseTo(10, 6);
  });
});

describe("bezel index: tap, drag, keyboard", () => {
  it("a tap on the bezel moves the light to the next point once; it is not the dial's tap and does not reach the page", () => {
    const { hit, onCycleFinish, onCycleView, parentClick } = setup();
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(hit, { clientX: 200, clientY: 100, pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    expect(onCycleView).not.toHaveBeenCalled();
    expect(parentClick).not.toHaveBeenCalled();
  });

  it("a drag along the bezel steps once per ~16° and its closing click does not step again", () => {
    const { hit, onCycleFinish } = setup();
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 1 }); // 90°
    fireEvent.pointerMove(hit, { clientX: 199, clientY: 108, pointerId: 1 }); // ~94.6°: not yet
    expect(onCycleFinish).not.toHaveBeenCalled();
    fireEvent.pointerMove(hit, { clientX: 196, clientY: 128, pointerId: 1 }); // ~106°: one step
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    fireEvent.pointerMove(hit, { clientX: 180, clientY: 160, pointerId: 1 }); // ~124°: another
    expect(onCycleFinish).toHaveBeenCalledTimes(2);
    fireEvent.pointerUp(hit, { clientX: 180, clientY: 160, pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(2);
    // the next plain tap steps again
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 2 });
    fireEvent.pointerUp(hit, { clientX: 200, clientY: 100, pointerId: 2 });
    fireEvent.click(hit, { detail: 1 });
    expect(onCycleFinish).toHaveBeenCalledTimes(3);
  });

  it("a drag the other way steps too (always to the next point)", () => {
    const { hit, onCycleFinish } = setup();
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(hit, { clientX: 196, clientY: 72, pointerId: 1 }); // ~74°
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
  });

  it("Enter and Space on the focused bezel (a native button click, detail 0) step, even right after a drag", () => {
    const { bezel, hit, onCycleFinish } = setup();
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(hit, { clientX: 196, clientY: 128, pointerId: 1 });
    fireEvent.pointerUp(hit, { pointerId: 1 }); // the browser sent no click after this drag
    expect(onCycleFinish).toHaveBeenCalledTimes(1);
    fireEvent.click(bezel, { detail: 0 });
    expect(onCycleFinish).toHaveBeenCalledTimes(2);
    expect(bezel.tagName).toBe("BUTTON");
    expect(bezel.getAttribute("aria-label")).toBe("Clock finish: Moonlit clay. Tap for next");
  });

  it("the light and the lit point follow the finish; the label names it", () => {
    const first = setup({ finish: "wheel" });
    const light = first.container.querySelector<SVGGElement>(".bio-clock__bezel-light")!;
    expect(light.getAttribute("data-finish-light")).toBe("wheel");
    expect(light.style.transform).toBe("rotate(81.0deg)");
    expect(first.bezel.getAttribute("aria-label")).toBe("Clock finish: Wheel clay. Tap for next");
    cleanup();
    const next = setup({ finish: nextFinish("wheel") });
    expect(next.container.querySelector<SVGGElement>(".bio-clock__bezel-light")!.style.transform).toBe("rotate(90.0deg)");
    expect(next.container.querySelector(".bio-clock__bezel-point.is-lit")!.getAttribute("data-finish-point")).toBe("dry");
  });

  it("a soft haptic click (vibrate 8) where supported", () => {
    const { hit, vibrate } = setup();
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(hit, { pointerId: 1 });
    fireEvent.click(hit, { detail: 1 });
    expect(vibrate).toHaveBeenCalledWith(8);
  });

  it("prefers-reduced-motion: the switch still happens, instantly, with no haptic", () => {
    const { hit, vibrate, onCycleFinish } = setup({ reduced: true });
    fireEvent.pointerDown(hit, { clientX: 200, clientY: 100, pointerId: 1 });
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
