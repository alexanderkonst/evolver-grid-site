// @vitest-environment jsdom
// Row 9, judge FAIL 2026-12-21 06:20 MST, fixes 1 and 2: the tour never scales a group past the box that holds it,
// and closing the face never brings the crystal back as a ghost. docs/specs/console/visual-design-v0.md §6h.
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getFace } from "@/lib/instrument/faces";
import en from "@/locales/en/common.json";
import YourAiInstrument from "../YourAiInstrument";

vi.mock("@/components/game/AirOctahedron", () => ({ default: () => null }));
vi.mock("@/components/game/ElementCrystal", () => ({ default: () => null }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({
    i18n: { resolvedLanguage: "en" },
    t: (key: string, opts?: { count?: number }) => {
      const value = key.split(".").reduce<unknown>((v, part) => (v as Record<string, unknown> | undefined)?.[part], en);
      if (typeof value === "string") return value;
      const plural = (en as unknown as { yourAiInstrument: Record<string, string> }).yourAiInstrument[
        `${key.split(".")[1]}_${opts?.count === 1 ? "one" : "other"}`
      ];
      return (plural ?? key).replace("{{count}}", String(opts?.count ?? ""));
    },
  }),
}));

beforeEach(() => {
  window.matchMedia = ((q: string) => ({ matches: false, media: q, addEventListener: vi.fn(), removeEventListener: vi.fn() })) as unknown as typeof window.matchMedia;
  Element.prototype.scrollTo = vi.fn() as unknown as typeof Element.prototype.scrollTo;
});
afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

const scaleOf = (el: HTMLElement): number => {
  const m = /scale\(([\d.]+)\)/.exec(el.style.transform);
  return m ? Number(m[1]) : 1;
};

describe("fix 1 · the tour spotlight never clips text", () => {
  it("no group is scaled past 1 on any beat; the others only recede", () => {
    const AirFace = getFace("air")!;
    render(<AirFace ownerId="tour" reduced={false} closeMs={600} active onBack={vi.fn()} onClose={vi.fn()} onNavigate={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: en.yourAiInstrument.replay }));
    for (let beat = 0; beat < 3; beat++) {
      const groups = [
        screen.getByRole("banner"),
        screen.getByRole("tablist"),
        screen.getByRole("heading", { name: en.yourAiInstrument.console, level: 3 }).closest("section") as HTMLElement,
        screen.getByTestId("instrument-footer"),
      ];
      for (const g of groups) expect(scaleOf(g)).toBeLessThanOrEqual(1);
      expect(groups.some((g) => scaleOf(g) < 1)).toBe(true);
      const next = screen.queryByRole("button", { name: en.yourAiInstrument.tourNext });
      if (next) fireEvent.click(next);
    }
  });
});

describe("fix 2 · closing from the face leaves no ghost crystal", () => {
  it("the air crystal stays hidden while the panel closes as an iris", () => {
    vi.useFakeTimers();
    window.localStorage.setItem("fytt:your-ai-tour-seen", "true");
    render(
      <MemoryRouter>
        <YourAiInstrument enabled ownerId="ghost" lit={{ earth: true, water: true, fire: true, air: true, ether: true }} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole("button", { name: en.instrument.open }));
    act(() => void vi.advanceTimersByTime(700));
    fireEvent.click(screen.getByTestId("instrument-body-air"));
    act(() => void vi.advanceTimersByTime(700));
    const crystal = () => screen.getByTestId("instrument-body-air");
    expect(crystal().style.opacity).toBe("0");
    fireEvent.click(screen.getByRole("button", { name: en.yourAiInstrument.close }));
    expect(crystal().style.opacity).toBe("0");
    act(() => void vi.advanceTimersByTime(300));
    expect(crystal().style.opacity).toBe("0");
    for (const li of screen.getAllByTestId(/instrument-body-(earth|water|fire|ether)/)) expect(li.style.opacity).toBe("0");
    vi.useRealTimers();
  });

  it("still returns the crystal to the glyph when the player closes from the arc (no face was open)", () => {
    vi.useFakeTimers();
    window.localStorage.setItem("fytt:your-ai-tour-seen", "true");
    render(
      <MemoryRouter>
        <YourAiInstrument enabled ownerId="ghost2" lit={{ earth: true, water: true, fire: true, air: true, ether: true }} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole("button", { name: en.instrument.open }));
    act(() => void vi.advanceTimersByTime(700));
    expect(screen.getByTestId("instrument-body-air").style.opacity).toBe("1");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByTestId("instrument-body-air").style.opacity).toBe("1");
    vi.useRealTimers();
  });
});
