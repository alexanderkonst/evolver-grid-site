// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getLunarState } from "@/lib/equilibrium-cycles";
import { phaseVerbText } from "@/lib/phaseVerbs";
import { LUNAR_SEGMENTS, lunarDisplayIndex } from "../../cycleSegments";
import { CycleEnergyBar } from "../CycleEnergyBar";
import { PhaseTransitionEyebrow } from "../PhaseTransitionEyebrow";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (_key: string, opts?: { defaultValue?: string }) => opts?.defaultValue ?? "" }),
}));

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

// K-ENG-9: the phase verb beside the one-word moon energy on /build/equilibrium (lunar bar and transition eyebrow).
const lunar = getLunarState(Date.UTC(2026, 11, 9, 12)); // a new moon: Clearing, release

const bar = (verbs: boolean) =>
  render(
    <CycleEnergyBar
      segments={LUNAR_SEGMENTS}
      currentIndex={lunarDisplayIndex(lunar.segmentIndex)}
      progress={lunar.progress}
      prevLabel={lunar.prevLabel}
      currentLabel={lunar.currentLabel}
      nextLabel={lunar.nextLabel}
      {...(verbs
        ? {
            prevVerb: phaseVerbText((lunar.segmentIndex + 7) % 8),
            currentVerb: phaseVerbText(lunar.segmentIndex),
            nextVerb: phaseVerbText((lunar.segmentIndex + 1) % 8),
          }
        : {})}
    />,
  );

describe("CycleEnergyBar phase verbs (K-ENG-9)", () => {
  it("the lunar pills show prev, current and next verbs beside the one-word energy", () => {
    expect(lunar.segmentIndex).toBe(0);
    const { container } = bar(true);
    const verbs = [...container.querySelectorAll("[data-phase-verb]")].map((el) => el.textContent);
    expect(verbs).toEqual(["note", "release", "receive"]); // order of the pill stack: previous, current, next
    const text = container.textContent ?? "";
    expect(text).toMatch(/Clearing\s*release/);
    expect(text).toContain("PREVIOUS:");
    expect(text).toMatch(/Planning\s*note\s*·/); // previous = engine 7
    // the verb sits right after the first word of the energy, the description follows
    expect(text).toMatch(/Resourcing\s*receive\s*·/);
  });

  it("without verbs (solar, zodiac, day bars) nothing changes", () => {
    const { container } = bar(false);
    expect(container.querySelectorAll("[data-phase-verb]")).toHaveLength(0);
  });
});

describe("PhaseTransitionEyebrow phase verb (K-ENG-9)", () => {
  it("names the new phase and its verb: «… moved into Clearing · release»", () => {
    window.localStorage.setItem("eq_lastSeenLunarPhase", "Waning Crescent");
    const { container } = render(<PhaseTransitionEyebrow currentSegmentIndex={0} currentPhaseName="New Moon" />);
    // the stored seen-phase is read in an effect, so the eyebrow shows after the first commit
    expect(container.textContent).toMatch(/into Clearing\s*·\s*release/);
    expect(container.querySelector("[data-phase-verb]")?.textContent).toMatch(/release/);
  });
});

describe("EquilibriumV2Page lunar bar wiring (source pin, K-ENG-9)", () => {
  const page = readFileSync(resolve(process.cwd(), "src/modules/equilibrium/EquilibriumV2Page.tsx"), "utf8");
  it("passes the verbs from phaseVerbs to the lunar bar only", () => {
    expect(page).toContain('from "@/lib/phaseVerbs"');
    expect(page.match(/currentVerb=/g)).toHaveLength(1);
    expect(page).toContain("prevVerb={phaseVerbText((cycles.lunar.segmentIndex + 7) % 8, t)}");
    expect(page).toContain("nextVerb={phaseVerbText((cycles.lunar.segmentIndex + 1) % 8, t)}");
  });
});
