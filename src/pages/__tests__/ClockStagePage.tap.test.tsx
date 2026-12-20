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
vi.mock("@/components/game/BiologicClock", () => ({
  useClockFinishValue: () => "moonlit",
  default: () => (
    <div className="bio-clock" data-testid="clock">
      <div className="bio-clock__watch">
        <div className="bio-clock__stage">
          <svg className="bio-clock__dial" viewBox="0 0 200 200" data-testid="dial" onClick={() => { (window as unknown as { __dialTaps: number }).__dialTaps += 1; }}>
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
  (window as unknown as { __dialTaps: number }).__dialTaps = 0;
});
afterEach(cleanup);

// Before Clock D (L-2) a tap on empty stage space cycled the background A → B → C → A (#661, item 4). The picture now follows the dial's theme (the crown), so
// the stage takes no taps of its own: the background never changes by a tap, and the dial, the crown and the door get every tap they are given.
describe("/equilibrium: the stage takes no taps; the picture follows the theme, not a tap (L-2, K-STG-3)", () => {
  it("a click in the clock's box or on the stage itself changes nothing", () => {
    const { stage, getByTestId } = setup();
    expect(stage.querySelector(".clock-backdrop")!.getAttribute("data-bg")).toBe("B");
    fireEvent.click(getByTestId("clock"), { clientX: 30, clientY: 30 });
    fireEvent.click(stage, { clientX: 5, clientY: 5 });
    fireEvent.click(getByTestId("clock"), { clientX: 970, clientY: 680 });
    expect(stage.querySelector(".clock-backdrop")!.getAttribute("data-bg")).toBe("B");
    expect(window.localStorage.getItem("bioclock-stage-bg")).toBeNull();
    expect((window as unknown as { __dialTaps: number }).__dialTaps).toBe(0);
  });

  it("a click anywhere on the dial's SVG square is the dial's: the dial gets the tap (clock-redo-656 taps its corner)", () => {
    const { getByTestId } = setup();
    fireEvent.click(getByTestId("dial"), { clientX: 500, clientY: 350 }); // the centre
    fireEvent.click(getByTestId("dial"), { clientX: 590, clientY: 350 }); // near the rim (90 px)
    fireEvent.click(getByTestId("ring"), { clientX: 410, clientY: 350 }); // a drawn ring
    fireEvent.click(getByTestId("dial"), { clientX: 408, clientY: 258 }); // the square's top-left corner, 8 px in: outside the disc, still the dial
    expect((window as unknown as { __dialTaps: number }).__dialTaps).toBe(4);
  });

  it("the crown, the door and the controls keep their taps", () => {
    const { stage, getByTestId, container } = setup();
    fireEvent.click(getByTestId("crown-hit"), { clientX: 700, clientY: 350 });
    fireEvent.click(getByTestId("crown"), { clientX: 700, clientY: 350 });
    fireEvent.click(getByTestId("door"), { clientX: 500, clientY: 480 });
    fireEvent.click(container.querySelector("[data-stage-control]")!, { clientX: 20, clientY: 680 });
    expect(stage.querySelector(".clock-backdrop")!.getAttribute("data-bg")).toBe("B");
  });
});
