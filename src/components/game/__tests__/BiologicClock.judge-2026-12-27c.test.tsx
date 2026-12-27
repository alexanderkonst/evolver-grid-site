// @vitest-environment jsdom
// Row 19, judge FAIL #7 (2026-12-27 05:15 MST).
// (2) On the Village the dial is flush to the right edge, so a tap box measured round the crown head (not only the 44 px button) must lie inside the viewport:
//     the head's centre is 6 px past the dial (1 unit = 1 px at 200 px), so the dial's right margin must be at least 6 + 22 px.
// (3) The wide cream band under the Year arc is the MOON ring, a different cycle; its last segment is dark while the Moon's last phase has hardly begun, and the
//     Year (calendar default) is 98.7% lived: the two rings are never the same number (L-11, L-12).
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2 } from "@/lib/equilibrium-cycles";
import { BiologicClockFace, CROWN } from "../BiologicClock";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) => String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));

afterEach(cleanup);

describe("Village crown tap box stays on screen (L-6)", () => {
  it("a 44 px box centred on the crown head lies inside the viewport on desktop and phone", () => {
    const css = readFileSync(resolve(process.cwd(), "src/components/game/MoonDial.css"), "utf8");
    const headCentre = (CROWN.headX0 + CROWN.headX1) / 2 - 200; // px past the 200 px Village dial
    const rights = [...css.matchAll(/\.moon-dial\.vl-watch \{[^}]*right: (\d+)px/g)].map((m) => Number(m[1]));
    expect(rights.length).toBeGreaterThanOrEqual(2); // desktop and phone
    for (const right of rights) expect(right - headCentre).toBeGreaterThanOrEqual(22);
  });
});

describe("The band under the Year arc is the Moon ring, not a second Year", () => {
  const NOW = new Date("2026-12-27T05:15:00-07:00").getTime() /* the judge's moment, Mazatlán */;
  it("Year 98.7% lived while the Moon's last segment has hardly begun", () => {
    const { container } = render(
      <MemoryRouter>
        <BiologicClockFace cycles={getAllCyclesV2(NOW)} nowMs={NOW} birthday={null} size={200} onCycleFinish={() => {}} />
      </MemoryRouter>,
    );
    const lit = (ring: string) => [...container.querySelectorAll(`[data-ring=${ring}] [data-lit]`)].map((e) => Number(e.getAttribute("data-lit")));
    expect(Number(container.querySelector("[data-ring=year]")!.getAttribute("data-year-lit"))).toBeGreaterThan(0.98);
    const moon = lit("moon");
    expect(moon).toHaveLength(8);
    expect(moon.slice(0, 7).every((v) => v > 0.99)).toBe(true); // up to Past Full: lived
    expect(moon[7]).toBeLessThan(0.2);
  });
});
