// @vitest-environment jsdom
// Console visual design, slice 2 (the oracle surface; cult synthesis Δ2, Δ7, Δ8):
// docs/specs/console/visual-design-v0.md §7.
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { writeConversation } from "@/lib/instrument/conversation";
import { getFace } from "@/lib/instrument/faces";
import { writeTourSeen } from "@/lib/yourAiInstrument";
import { INK, MUTED, contrast } from "@/components/game/console/consoleTheme";
import en from "@/locales/en/common.json";
import "../YourAiInstrument";

vi.mock("@/components/game/AirOctahedron", () => ({ default: () => null }));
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

const ownerId = "oracle-surface";
const history = [
  { role: "player" as const, text: "What should I do first?" },
  { role: "ai" as const, text: "Start with the goal." },
  { role: "player" as const, text: "And then?" },
  { role: "ai" as const, text: "Then the case for it." },
];

const renderFace = () => {
  const AirFace = getFace("air")!;
  return render(<AirFace ownerId={ownerId} reduced closeMs={0} active onBack={vi.fn()} onClose={vi.fn()} onNavigate={vi.fn()} />);
};

beforeEach(() => {
  writeTourSeen();
  writeConversation(ownerId, history);
});
afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

describe("Δ7 header subtraction", () => {
  it("keeps only back, the title and close in the header", () => {
    renderFace();
    const header = screen.getByRole("banner");
    expect(within(header).getAllByRole("button").map((b) => b.getAttribute("aria-label"))).toEqual([
      en.instrument.back,
      en.yourAiInstrument.close,
    ]);
    expect(within(header).getByRole("heading", { name: en.yourAiInstrument.title })).toBeTruthy();
    expect(within(header).queryByText(en.yourAiInstrument.powered)).toBeNull();
    expect(within(header).queryByText(/turns? left today/)).toBeNull();
  });

  it("moves the powered line, the free turns and the replay into a small footer", () => {
    renderFace();
    const footer = within(screen.getByTestId("instrument-footer"));
    expect(footer.getByText(en.yourAiInstrument.powered)).toBeTruthy();
    expect(footer.getByText(/turns left today/)).toBeTruthy();
    const replay = footer.getByRole("button", { name: en.yourAiInstrument.replay });
    fireEvent.click(replay);
    // The tour starts again from the footer's button.
    expect(screen.getByRole("region", { name: en.yourAiInstrument.tourLabel })).toBeTruthy();
  });
});

describe("Δ2 answers on the surface, no bubbles", () => {
  it("draws no box around any line of the conversation", () => {
    renderFace();
    const log = screen.getByRole("log");
    expect(log.className).not.toMatch(/rounded/);
    expect(log.getAttribute("style") ?? "").not.toMatch(/border|background/i);
    for (const m of history) {
      const line = within(log).getByText(m.text);
      expect(line.className).not.toMatch(/rounded|\bpx-3\b/);
      expect(line.getAttribute("style") ?? "").not.toMatch(/border|background/i);
    }
  });

  it("caps the answer measure near 60 characters", () => {
    renderFace();
    const line = within(screen.getByRole("log")).getByText("Then the case for it.");
    expect(line.className).toMatch(/max-w-\[60ch\]/);
  });

  it("marks the player's lines with a small «You» label, right-aligned", () => {
    renderFace();
    const log = within(screen.getByRole("log"));
    expect(log.getAllByText(en.yourAiInstrument.you)).toHaveLength(2);
    const line = log.getByText("And then?");
    expect(line.closest("[data-role='player']")?.className).toMatch(/items-end|text-right/);
  });

  it("keeps the latest exchange at full contrast and steps the older one down", () => {
    renderFace();
    const log = within(screen.getByRole("log"));
    const color = (text: string) => log.getByText(text).closest("[data-role]")?.getAttribute("data-latest");
    expect(color("What should I do first?")).toBe("false");
    expect(color("Start with the goal.")).toBe("false");
    expect(color("And then?")).toBe("true");
    expect(color("Then the case for it.")).toBe("true");
    expect((log.getByText("Start with the goal.") as HTMLElement).style.color).not.toBe((log.getByText("Then the case for it.") as HTMLElement).style.color);
  });

  it("shows the greeting at full contrast while the conversation is empty", () => {
    writeConversation(ownerId, []);
    renderFace();
    const greeting = within(screen.getByRole("log")).getByText(en.yourAiInstrument.greeting);
    expect(greeting.closest("[data-role]")?.getAttribute("data-latest")).toBe("true");
  });
});

describe("Δ8 glass over dark", () => {
  it("is a translucent panel with a hairline, no shadow, and one engraved arc", () => {
    renderFace();
    const panel = document.querySelector<HTMLElement>("[data-face-root='air']")!;
    expect(panel.style.backgroundColor.replace(/\s/g, "")).toBe("rgba(11,14,19,0.86)");
    expect(panel.style.boxShadow).toBe("");
    expect(panel.style.border).toMatch(/1px solid/);
    const arc = within(panel).getByTestId("air-arc");
    expect(arc.getAttribute("aria-hidden")).toBe("true");
    expect(panel.querySelectorAll("[data-testid='air-arc']")).toHaveLength(1);
  });

  it("keeps text at AA contrast over the worst case: white world behind the glass", () => {
    const over = (alpha: number, base: [number, number, number], back: number) =>
      "#" + base.map((c) => Math.round(alpha * c + (1 - alpha) * back).toString(16).padStart(2, "0")).join("");
    const worst = over(0.86, [11, 14, 19], 255);
    expect(contrast(INK, worst)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(MUTED, worst)).toBeGreaterThanOrEqual(4.5);
  });
});
