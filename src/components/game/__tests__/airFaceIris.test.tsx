// @vitest-environment jsdom
// Console visual design, slice 5 (the rite: the iris, cult synthesis Δ6 and Δ9):
// docs/specs/console/visual-design-v0.md §6e.
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getFace } from "@/lib/instrument/faces";
import { writeTourSeen } from "@/lib/yourAiInstrument";
import en from "@/locales/en/common.json";
import "../YourAiInstrument";

vi.mock("@/components/game/AirOctahedron", () => ({ default: () => null }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({
    i18n: { resolvedLanguage: "en" },
    t: (key: string) => {
      const value = key.split(".").reduce<unknown>((v, part) => (v as Record<string, unknown> | undefined)?.[part], en);
      return typeof value === "string" ? value : key;
    },
  }),
}));

const renderFace = (props: { reduced: boolean; active: boolean }) => {
  const AirFace = getFace("air")!;
  return render(
    <AirFace ownerId="iris" reduced={props.reduced} closeMs={props.reduced ? 150 : 600} active={props.active} onBack={vi.fn()} onClose={vi.fn()} onNavigate={vi.fn()} />,
  );
};
const panel = () => document.querySelector<HTMLElement>("[data-face-root='air']")!;

beforeEach(() => writeTourSeen());
afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
  window.localStorage.clear();
});

describe("Δ6 opening is an iris out of the crystal", () => {
  it("starts closed to a point at the crystal and opens to more than the whole panel", () => {
    const { rerender } = renderFace({ reduced: false, active: false });
    expect(panel().dataset.iris).toBe("closed");
    expect(panel().style.clipPath.replace(/\s+/g, " ")).toMatch(/^circle\(0px at calc\(50% \+ var\(--your-ai-rise-x\)\) calc\(50% \+ var\(--your-ai-rise-y\)\)\)$/);
    const AirFace = getFace("air")!;
    rerender(<AirFace ownerId="iris" reduced={false} closeMs={600} active onBack={vi.fn()} onClose={vi.fn()} onNavigate={vi.fn()} />);
    expect(panel().dataset.iris).toBe("open");
    expect(panel().style.clipPath).toMatch(/^circle\(150% at calc\(50% \+ var\(--your-ai-rise-x\)\) calc\(50% \+ var\(--your-ai-rise-y\)\)\)$/);
  });

  it("moves in 450 ms on the existing ease, the same both ways (Δ9: close is the reverse)", () => {
    renderFace({ reduced: false, active: true });
    const t = panel().style.transition;
    expect(t).toMatch(/clip-path 450ms cubic-bezier\(0\.22, 0\.8, 0\.24, 1\)/);
    expect(t).not.toMatch(/\btransform\b/);
    expect(panel().style.transform).toBe("");
  });

  it("no longer shrinks the panel into the crystal: the scale is gone", () => {
    renderFace({ reduced: false, active: false });
    expect(panel().style.transform).toBe("");
    expect(panel().getAttribute("style") ?? "").not.toMatch(/scale\(/);
  });
});

describe("reduced motion keeps a 150 ms crossfade", () => {
  it("fades, with no clip and no movement, open or closed", () => {
    const { rerender } = renderFace({ reduced: true, active: false });
    expect(panel().style.clipPath).toBe("");
    expect(panel().style.opacity).toBe("0");
    expect(panel().style.transition).toMatch(/opacity 150ms/);
    expect(panel().style.transition).not.toMatch(/clip-path/);
    const AirFace = getFace("air")!;
    rerender(<AirFace ownerId="iris" reduced closeMs={150} active onBack={vi.fn()} onClose={vi.fn()} onNavigate={vi.fn()} />);
    expect(panel().style.opacity).toBe("1");
    expect(panel().style.clipPath).toBe("");
  });
});

describe("the rite never adds a wait", () => {
  it("keeps the panel interactive while it opens (the iris is paint only)", () => {
    renderFace({ reduced: false, active: true });
    expect(panel().className).toMatch(/pointer-events-auto/);
  });
});
