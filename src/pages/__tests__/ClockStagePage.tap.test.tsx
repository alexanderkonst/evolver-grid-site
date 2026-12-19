// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, def?: string | Record<string, unknown>) => (typeof def === "string" ? def : String(def?.defaultValue ?? "")),
  }),
}));

// The clock's DOM as the stage sees it: `.bio-clock` as wide as the stage, the dial's SVG (a square box with a disc and a ring drawn in it), the crown, the door.
let view = "1";
vi.mock("@/components/game/BiologicClock", () => ({
  PLASMA: { day: 108, year: 121, width: 3 },
  default: () => (
    <div className="bio-clock" data-view={view} data-testid="clock">
      <div className="bio-clock__watch">
        <div className="bio-clock__stage">
          <svg className="bio-clock__dial" viewBox={view === "3" ? "-38 -38 276 276" : "0 0 200 200"} data-testid="dial" onClick={() => { (window as unknown as { __dialTaps: number }).__dialTaps += 1; }}>
            <circle data-testid="ring" cx="100" cy="100" r="84" fill="none" stroke="#fff" strokeWidth="10" />
          </svg>
          <button type="button" className="bio-clock__crown" data-testid="crown"><svg><rect className="bio-clock__crown-hit" data-testid="crown-hit" /></svg></button>
        </div>
        <a className="bio-clock__door" href="/build/equilibrium" data-testid="door">Open Equilibrium →</a>
      </div>
    </div>
  ),
}));

vi.mock("@/components/game/GameShellV2", () => ({ default: (p: { children: unknown }) => <div>{p.children as never}</div> }));

import { ClockStage } from "../ClockStagePage";
import { STAGE_BG_KEY } from "@/lib/clockStage";

const rect = (el: Element, r: { left: number; top: number; width: number; height: number }) => {
  el.getBoundingClientRect = () => ({ ...r, x: r.left, y: r.top, right: r.left + r.width, bottom: r.top + r.height, toJSON: () => ({}) }) as DOMRect;
};

const setup = () => {
  const utils = render(<MemoryRouter><ClockStage /></MemoryRouter>);
  const stage = utils.container.querySelector<HTMLElement>(".clock-stage")!;
  // a 1000 × 700 stage; the dial is a 200 px square at (400, 250): its disc is the circle of radius 100 round (500, 350)
  rect(utils.getByTestId("dial"), { left: 400, top: 250, width: 200, height: 200 });
  return { ...utils, stage };
};

beforeEach(() => {
  window.localStorage.clear();
  window.localStorage.setItem(STAGE_BG_KEY, "A"); // the first background, so the cycle reads A → B → C → A
  (window as unknown as { __dialTaps: number }).__dialTaps = 0;
  view = "1";
});
afterEach(cleanup);

describe("/equilibrium: a tap on empty stage space cycles the background A → B → C → A (#661, item 4)", () => {
  it("a click in the clock's box, outside the dial's disc, cycles; the box is `.bio-clock`, as wide as the stage", () => {
    const { stage, getByTestId } = setup();
    expect(stage.getAttribute("data-bg")).toBe("A");
    // inside `.bio-clock` (the target), far from the disc: the margins, the corners
    fireEvent.click(getByTestId("clock"), { clientX: 30, clientY: 30 });
    expect(stage.getAttribute("data-bg")).toBe("B");
    fireEvent.click(getByTestId("clock"), { clientX: 970, clientY: 680 });
    expect(stage.getAttribute("data-bg")).toBe("C");
    fireEvent.click(getByTestId("clock"), { clientX: 700, clientY: 100 });
    expect(stage.getAttribute("data-bg")).toBe("A");
  });

  it("a click on the stage itself cycles, and the dial gets no tap", () => {
    const { stage } = setup();
    fireEvent.click(stage, { clientX: 5, clientY: 5 });
    expect(stage.getAttribute("data-bg")).toBe("B");
    expect((window as unknown as { __dialTaps: number }).__dialTaps).toBe(0);
  });

  it("a click anywhere on the dial's SVG square is the dial's: no background change, the dial gets the tap (clock-redo-656 taps its corner)", () => {
    const { stage, getByTestId } = setup();
    fireEvent.click(getByTestId("dial"), { clientX: 500, clientY: 350 }); // the centre
    fireEvent.click(getByTestId("dial"), { clientX: 590, clientY: 350 }); // near the rim (90 px)
    fireEvent.click(getByTestId("ring"), { clientX: 410, clientY: 350 }); // a drawn ring
    fireEvent.click(getByTestId("dial"), { clientX: 408, clientY: 258 }); // the square's top-left corner, 8 px in: outside the disc, still the dial
    expect(stage.getAttribute("data-bg")).toBe("A");
    expect((window as unknown as { __dialTaps: number }).__dialTaps).toBe(4);
  });

  it("the crown, the door and the controls are not stage taps", () => {
    const { stage, getByTestId, container } = setup();
    fireEvent.click(getByTestId("crown-hit"), { clientX: 700, clientY: 350 });
    fireEvent.click(getByTestId("crown"), { clientX: 700, clientY: 350 });
    fireEvent.click(getByTestId("door"), { clientX: 500, clientY: 480 });
    // a stage control (jsdom has no element fullscreen, so the page shows its «Add to Home Screen» line, which is marked as a control)
    fireEvent.click(container.querySelector("[data-stage-control]")!, { clientX: 20, clientY: 680 });
    expect(stage.getAttribute("data-bg")).toBe("A");
  });

  it("the choice is remembered (the same key as before)", () => {
    const { getByTestId } = setup();
    fireEvent.click(getByTestId("clock"), { clientX: 30, clientY: 30 });
    expect(window.localStorage.getItem(STAGE_BG_KEY)).toBe("B");
  });

  it("expanded view (Year and Day): the whole square is the dial's; only space outside it cycles", () => {
    view = "3";
    const { stage, getByTestId } = setup();
    rect(getByTestId("dial"), { left: 362, top: 212, width: 276, height: 276 }); // 276 units: 1 px per unit; centre (500, 350)
    fireEvent.click(getByTestId("dial"), { clientX: 500 + 120, clientY: 350 }); // on the Year ring (r 121)
    fireEvent.click(getByTestId("dial"), { clientX: 370, clientY: 220 }); // the corner, 8 px in
    expect(stage.getAttribute("data-bg")).toBe("A");
    expect((window as unknown as { __dialTaps: number }).__dialTaps).toBe(2);
    fireEvent.click(getByTestId("clock"), { clientX: 100, clientY: 350 }); // `.bio-clock` outside the dial's square
    expect(stage.getAttribute("data-bg")).toBe("B");
  });
});
