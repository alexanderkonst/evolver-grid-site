// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import InstrumentGlyph from "@/components/game/InstrumentGlyph";
import type { ElementKey } from "@/data/villagePlaces";

const ALL_LIT: Record<ElementKey, boolean> = { air: true, fire: true, ether: true, water: true, earth: true };

const renderGlyph = (glints: Partial<Record<ElementKey, boolean>> = {}) =>
  render(
    <InstrumentGlyph
      lit={ALL_LIT}
      glints={glints as never}
      carried
      open={false}
      reduced
      label="My AI"
      onToggle={() => {}}
      onSwipeUp={() => {}}
    />,
  );

afterEach(cleanup);

describe("InstrumentGlyph (closed)", () => {
  it("draws no element bodies inside the octahedron, even with every quarter lit", () => {
    const { getByTestId } = renderGlyph();
    const svg = getByTestId("instrument-glyph-svg");
    // Ring, moon (circle + lit polygon), 4 faces, cloud, edges: no per-element groups with a transform.
    expect(svg.querySelectorAll("g[transform][stroke]")).toHaveLength(0);
    expect(svg.querySelectorAll("polyline")).toHaveLength(0);
  });

  it("shows no glint dot when nothing changed", () => {
    const { getByTestId } = renderGlyph();
    expect(getByTestId("instrument-glyph-svg").querySelector("[data-testid='instrument-glyph-glint']")).toBeNull();
  });

  it("shows exactly one quiet glint dot at the right vertex when any element glints", () => {
    const { getByTestId } = renderGlyph({ fire: true, water: true });
    const dots = getByTestId("instrument-glyph-svg").querySelectorAll("[data-testid='instrument-glyph-glint']");
    expect(dots).toHaveLength(1);
    const dot = dots[0];
    expect(dot.getAttribute("cx")).toBe("93");
    expect(dot.getAttribute("cy")).toBe("53");
    expect(dot.getAttribute("r")).toBe("3");
    expect(dot.getAttribute("fill")).toBe("#f2f6f8");
    expect(dot.getAttribute("stroke")).toBe("#0b0e13");
    expect(dot.getAttribute("class")).toContain("motion-safe:animate-pulse");
    expect(getByTestId("instrument-glyph").getAttribute("data-glints")).toBe("fire,water");
  });
});
