// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getJourneyModule } from "@/data/journeyModules";
import ModuleOutro from "../ModuleOutro";

/**
 * Issue #639, item 10: the Outro keeps the 1–10 scale on screen after an answer, says why the choice
 * button is off, and sets a long result (a mission sentence) as a sentence.
 */

const victory = vi.hoisted(() => ({
  value: { available: true, signedIn: true, loading: false, rating: null as number | null, rate: async () => ({ ok: true as const }) },
}));
const decision = vi.hoisted(() => ({
  value: { available: true, signedIn: true, loading: false, choice: null, choose: async () => ({ ok: true as const }) },
}));

vi.mock("@/hooks/useJourneyVictory", () => ({ useJourneyVictory: () => victory.value }));
vi.mock("@/hooks/useModuleChoice", () => ({ useModuleChoice: () => decision.value }));
vi.mock("@/hooks/useCharacterSheet", () => ({ useCharacterSheet: () => ({}) }));
vi.mock("@/hooks/useVillageParticles", () => ({
  markParticleInvite: () => undefined,
  useVillageParticles: () => ({}),
}));
vi.mock("@/components/game/LeaveParticle", () => ({ default: () => null }));
vi.mock("@/lib/motion", () => ({ useLeave: () => ({ leaving: false, leave: (_go: () => void, e?: { preventDefault: () => void }) => e?.preventDefault() }) }));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? key).replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(opts?.[k] ?? "")),
  }),
}));

const MISSION = getJourneyModule("discover-mission")!;
const LONG =
  "Assist humanity evolve into a consciously coordinated civilization by awakening individual genius, integrating consciousness with technology, and architecting systems.";

const show = (result = LONG) =>
  render(
    <MemoryRouter>
      <ModuleOutro module={MISSION} result={result} />
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  victory.value = { ...victory.value, rating: null };
});

describe("ModuleOutro (#639 item 10)", () => {
  it("shows the 1–10 scale before an answer", () => {
    show();
    expect(screen.getAllByRole("button", { name: /of 10$/ })).toHaveLength(10);
  });

  it("keeps the scale after an answer, the chosen number marked, with the thanks under it", () => {
    victory.value = { ...victory.value, rating: 7 };
    show();
    const buttons = screen.getAllByRole("button", { name: /of 10$/ });
    expect(buttons).toHaveLength(10);
    expect(screen.getByRole("button", { name: "7 of 10" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "3 of 10" }).getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("Thank you. You gave it 7 of 10.")).toBeTruthy();
  });

  it("says why «This is my choice» is off, and turns it on when there is an answer", () => {
    show();
    const button = screen.getByRole("button", { name: "This is my choice" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    const why = screen.getByText("Write your choice above to turn this button on.");
    expect(button.getAttribute("aria-describedby")).toBe(why.id);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "My sister" } });
    expect(button.disabled).toBe(false);
    expect(screen.queryByText("Write your choice above to turn this button on.")).toBeNull();
  });

  it("sets a long result as a sentence, not as display type", () => {
    const { container } = show();
    expect(container.querySelector(".mf__result--long")).not.toBeNull();
    expect(container.querySelector(".mf__badge--long")).not.toBeNull();
  });

  it("keeps a short result in display type", () => {
    const { container } = show("Help founders ship");
    expect(container.querySelector(".mf__result--long")).toBeNull();
  });
});
