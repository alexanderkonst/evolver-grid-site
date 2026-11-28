// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import ElementCrystal from "@/components/game/ElementCrystal";

/** A recording 2D context: enough surface for the crystal drawing, counts clears (one per frame). */
const makeCtx = (canvas: HTMLCanvasElement) => {
  const clears = { n: 0 };
  const grad = { addColorStop: () => {} };
  const target: Record<string, unknown> = {
    canvas,
    clearRect: () => {
      clears.n += 1;
    },
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
    createPattern: () => ({}),
  };
  const ctx = new Proxy(target, {
    get: (t, k: string) => (k in t ? t[k] : () => {}),
    set: (t, k: string, v) => {
      t[k] = v;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, clears };
};

let raf: { pending: Map<number, FrameRequestCallback>; next: number };
let ctxs: ReturnType<typeof makeCtx>[];

beforeEach(() => {
  ctxs = [];
  raf = { pending: new Map(), next: 1 };
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    const id = raf.next++;
    raf.pending.set(id, cb);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => raf.pending.delete(id));
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement) {
    const made = makeCtx(this);
    ctxs.push(made);
    return made.ctx;
  } as unknown as typeof HTMLCanvasElement.prototype.getContext;
  // Images never load in jsdom: the crystal stays bare, which is the state under test.
  vi.stubGlobal("devicePixelRatio", 3);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const runFrames = (n: number, startMs = 1000) => {
  for (let i = 0; i < n; i++) {
    const cbs = [...raf.pending.entries()];
    raf.pending.clear();
    for (const [, cb] of cbs) cb(startMs + i * 40);
  }
};

describe("ElementCrystal", () => {
  it("sizes the box in CSS px and the canvas at dpr capped at 2 (no layout shift)", () => {
    const { container } = render(<ElementCrystal element="fire" size={48} />);
    const c = container.querySelector("canvas")!;
    expect(c.style.width).toBe("48px");
    expect(c.style.height).toBe("48px");
    expect(c.width).toBe(96);
    expect(c.height).toBe(96);
  });

  it("spin=false draws one still frame and runs no animation loop", () => {
    render(<ElementCrystal element="water" size={48} />);
    expect(ctxs[0].clears.n).toBe(1);
    expect(raf.pending.size).toBe(0);
  });

  it("spin=true runs one loop and keeps drawing", () => {
    render(<ElementCrystal element="earth" size={40} spin />);
    expect(raf.pending.size).toBe(1);
    const before = ctxs[0].clears.n;
    runFrames(5);
    expect(ctxs[0].clears.n).toBeGreaterThan(before);
    expect(raf.pending.size).toBe(1);
  });

  it("reduced motion is always still, even with spin", () => {
    const { container } = render(<ElementCrystal element="aether" size={40} spin reduced />);
    expect(raf.pending.size).toBe(0);
    expect(ctxs[0].clears.n).toBe(1);
    expect(container.querySelector("canvas")!.dataset.spin).toBe("false");
  });

  it("is capped at 30 fps: ticks closer than a frame apart draw nothing", () => {
    render(<ElementCrystal element="fire" size={40} spin />);
    runFrames(1, 1000);
    const n = ctxs[0].clears.n;
    runFrames(1, 1010);
    expect(ctxs[0].clears.n).toBe(n);
    runFrames(1, 1050);
    expect(ctxs[0].clears.n).toBe(n + 1);
  });

  it("stops the loop when the tab is hidden and resumes when it is visible", () => {
    render(<ElementCrystal element="fire" size={40} spin />);
    expect(raf.pending.size).toBe(1);
    Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
    document.dispatchEvent(new Event("visibilitychange"));
    expect(raf.pending.size).toBe(0);
    Object.defineProperty(document, "hidden", { configurable: true, get: () => false });
    document.dispatchEvent(new Event("visibilitychange"));
    expect(raf.pending.size).toBe(1);
  });

  it("stops the loop when spin turns off and when it unmounts", () => {
    const { rerender, unmount } = render(<ElementCrystal element="fire" size={40} spin />);
    expect(raf.pending.size).toBe(1);
    rerender(<ElementCrystal element="fire" size={40} spin={false} />);
    expect(raf.pending.size).toBe(0);
    rerender(<ElementCrystal element="fire" size={40} spin />);
    expect(raf.pending.size).toBe(1);
    unmount();
    expect(raf.pending.size).toBe(0);
  });
});
