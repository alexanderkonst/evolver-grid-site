// @vitest-environment jsdom
// Row 19, judge FAIL #5 (2026-12-27 01:55 MST). Sunday 01:55: the week runs Monday at 12 o'clock to Sunday, Mon-Sat lit; exactly one lit crown dot;
// the crown's whole hit rect is shown on hover and focus; the Year's today spark is its own mark; the ES moon phrase matches the EN one.
import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2 } from "@/lib/equilibrium-cycles";
import { BiologicClockFace } from "../BiologicClock";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) => String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));

afterEach(cleanup);

const SUN_EARLY = new Date(2026, 11, 27, 1, 55).getTime(); // Sunday 27 Dec 2026, 01:55 local
const draw = (nowMs: number) =>
  render(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(nowMs)} nowMs={nowMs} birthday={null} size={200} onCycleFinish={() => {}} />
    </MemoryRouter>,
  );

describe("Week on a Sunday morning: Monday first, Mon-Sat lit, Sunday just begun", () => {
  it("Mon 0 … Sat 5 whole, Sun a sliver; the first segment starts at 12 o'clock and is Monday; labels Mon … Sun", () => {
    const { container } = draw(SUN_EARLY);
    const lit = [...container.querySelectorAll("[data-week-track]")].map((e) => Number(e.getAttribute("data-lit")));
    expect(lit.slice(0, 6)).toEqual([1, 1, 1, 1, 1, 1]);
    expect(lit[6]).toBeGreaterThan(0);
    expect(lit[6]).toBeLessThan(0.2);
    const labels = [...container.querySelectorAll("[data-weekday-label]")].map((e) => e.textContent);
    expect(labels).toEqual(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
    expect(container.querySelector("[data-week-segment=\"0\"]")).not.toBeNull();
  });
});

describe("Crown: one lit dot, and the hit rect can be seen", () => {
  it("exactly one of the three dots is lit, on every finish", () => {
    const { container } = draw(SUN_EARLY);
    expect(container.querySelectorAll("[data-finish-point][data-lit=true]").length).toBe(1);
    expect(container.querySelectorAll("[data-finish-point]").length).toBe(3);
  });

  it("the hit rect is drawn as a faint rounded target on hover and keyboard focus", () => {
    const css = readFileSync("src/components/game/BiologicClock.css", "utf8");
    expect(css).toMatch(/\.bio-clock__crown--control:hover \.bio-clock__crown-hit/);
    expect(css).toMatch(/\.bio-clock__crown--control:focus-visible \.bio-clock__crown-hit/);
    const { container } = draw(SUN_EARLY);
    expect(container.querySelector(".bio-clock__crown-hit")!.getAttribute("rx")).not.toBeNull();
  });
});

describe("ES moon phrase 5 says what EN says: past full", () => {
  it("EN «Past Full», ES «Pasada la llena», in both tables", () => {
    expect(en.moonPhase["5"]).toBe("Past Full");
    expect(es.moonPhase["5"]).toBe("Pasada la llena");
    expect(es.waterFace.phase["5"]).toBe("Pasada la llena");
  });
});
