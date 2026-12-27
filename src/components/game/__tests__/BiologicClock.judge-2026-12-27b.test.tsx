// @vitest-environment jsdom
// Row 19, judge FAIL #6 (2026-12-27 03:20 MST). A guest (no birthday) has the calendar year lit from 1 January: only the «now» spark marks the year, not a
// second amber bead at 12 that reads as «the dot on 1 January». A saved birthday keeps its bead at 12 (L-15). The crown button is >= 44x44 (L-6).
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2 } from "@/lib/equilibrium-cycles";
import { BiologicClockFace, crownHit } from "../BiologicClock";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) => String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));

afterEach(cleanup);

const NOW = new Date(2026, 11, 27, 3, 20).getTime();
const draw = (birthday: string | null) =>
  render(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(NOW)} nowMs={NOW} birthday={birthday} size={200} onCycleFinish={() => {}} />
    </MemoryRouter>,
  );

describe("Year ring amber marks", () => {
  it("guest default: the calendar year is lit and the only mark is the now-spark (no birthday bead at 12)", () => {
    const { container } = draw(null);
    const year = container.querySelector("[data-ring=year]")!;
    expect(year.getAttribute("data-year-default")).toBe("calendar");
    expect(Number(year.getAttribute("data-year-lit"))).toBeGreaterThan(0.98);
    expect(year.querySelector("[data-birthday-dot]")).toBeNull();
    expect(year.querySelector("[data-now-spark=year]")).not.toBeNull();
  });

  it("a saved birthday keeps its bead at 12 and the spark at now", () => {
    const { container } = draw("1985-01-04");
    const year = container.querySelector("[data-ring=year]")!;
    expect(year.getAttribute("data-year-default")).toBeNull();
    expect(year.querySelector("[data-birthday-dot]")).not.toBeNull();
    expect(year.querySelector("[data-now-spark=year]")).not.toBeNull();
  });
});

describe("Crown hit box (L-6)", () => {
  it("is at least 44x44 CSS px at every dial size from a Village dial to the stage", () => {
    for (let px = 120; px <= 768; px += 8) {
      const h = crownHit(px / 200);
      expect(h.w * (px / 200)).toBeGreaterThanOrEqual(44);
      expect(h.h * (px / 200)).toBeGreaterThanOrEqual(44);
    }
  });
});
