import { describe, expect, it, vi } from "vitest";
import { PANEL_WIDTHS, placePanel, type Rect } from "../MoonDial";

// MoonDial pulls in the connected clock, which reads Supabase (needs a browser); only the pure placement is tested here.
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

// Issue #614 item 2: the open panel on the village map must not cover or clip a place label.
const rect = (left: number, top: number, w: number, h: number): Rect => ({ left, top, right: left + w, bottom: top + h });
const overlaps = (a: Rect, b: Rect) => Math.min(a.right, b.right) > Math.max(a.left, b.left) && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top);
const bounds = rect(0, 0, 1920, 1200);
const dial = rect(1630, 66, 276, 276);
const natural = rect(1566, 350, 340, 350); // under the dial, right-aligned

const applied = (r: ReturnType<typeof placePanel>, panel: Rect): Rect => {
  const w = r.width ?? panel.right - panel.left;
  const left = panel.right - w + r.dx;
  return rect(left, panel.top + r.dy, w, panel.bottom - panel.top);
};

describe("placePanel", () => {
  it("stays under the dial when it covers no label and no art", () => {
    const r = placePanel({ panel: natural, dial, bounds, labels: [rect(100, 100, 120, 26)] });
    expect(r).toEqual({ dx: 0, dy: 0, width: null, labelOverlap: 0 });
  });

  it("moves off a label it would cover («NOT OPEN YET», «CO-WORKING»), and stays inside the screen, clear of the dial", () => {
    const labels = [rect(1440, 395, 120, 26), rect(1560, 420, 130, 26), rect(1380, 500, 150, 26), rect(1700, 600, 140, 26), rect(1500, 690, 160, 26)];
    expect(labels.some((l) => overlaps(l, natural))).toBe(true);
    const r = placePanel({ panel: natural, dial, bounds, labels });
    const at = applied(r, natural);
    expect(r.labelOverlap).toBe(0);
    for (const l of labels) expect(overlaps(at, l)).toBe(false);
    expect(overlaps(at, dial)).toBe(false);
    expect(at.left).toBeGreaterThanOrEqual(8);
    expect(at.right).toBeLessThanOrEqual(1912);
    expect(at.bottom).toBeLessThanOrEqual(1192);
  });

  it("a label counts far more than a piece of art: it takes the art when that is the only way to keep every label clear", () => {
    // labels everywhere except the corner at the bottom right; there stands a piece of art
    const labels = [rect(1300, 340, 700, 40), rect(0, 340, 1300, 900), rect(1300, 380, 20, 820)];
    const art = [rect(1500, 800, 300, 300)];
    const r = placePanel({ panel: natural, dial, bounds, labels, art });
    const at = applied(r, natural);
    expect(r.labelOverlap).toBe(0);
    for (const l of labels) expect(overlaps(at, l)).toBe(false);
  });

  it("narrows to the next width when no spot at the wider one is free (the 1024 px tablet)", () => {
    const tablet = rect(0, 0, 1024, 1366);
    const tdial = rect(732, 66, 276, 276);
    const tnat = rect(668, 350, 340, 350);
    // a free strip of 290 px beside a wall of labels: 340 px does not fit, 270 does
    const labels = [rect(300, 0, 724, 1366)];
    const sizes = PANEL_WIDTHS.slice(1).map((w) => ({ w, h: 380 }));
    const wide = placePanel({ panel: tnat, dial: tdial, bounds: tablet, labels });
    expect(wide.labelOverlap).toBeGreaterThan(0);
    const narrow = placePanel({ panel: tnat, dial: tdial, bounds: tablet, labels, sizes });
    expect(narrow.width).not.toBeNull();
    const at = applied(narrow, tnat);
    expect(narrow.labelOverlap).toBe(0);
    expect(at.right).toBeLessThanOrEqual(300);
    expect(at.left).toBeGreaterThanOrEqual(8);
  });
});
