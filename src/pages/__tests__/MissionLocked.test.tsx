// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import MissionLocked from "../MissionLocked";

/**
 * Issue #639, item 7: /mission, /discover-mission and /zone-of-genius/mission send a player whose
 * top talent is saved straight to /mission-discovery; everyone else meets the locked notice.
 */

const sheet = vi.hoisted(() => ({ value: { isLoading: false, topTalent: null as string | null } }));
vi.mock("@/hooks/useCharacterSheet", () => ({ useCharacterSheet: () => sheet.value }));
// The English default is the source, so the page reads without the catalog.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: { defaultValue?: string }) => opts?.defaultValue ?? key,
  }),
}));

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/mission" element={<MissionLocked />} />
        <Route path="/discover-mission" element={<MissionLocked />} />
        <Route path="/zone-of-genius/mission" element={<MissionLocked />} />
        <Route path="/mission-discovery" element={<p>THE MISSION STEP</p>} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  sheet.value = { isLoading: false, topTalent: null };
});

describe("MissionLocked (#639 item 7)", () => {
  it.each(["/mission", "/discover-mission", "/zone-of-genius/mission"])("%s goes to the mission step when the top talent is saved", (path) => {
    sheet.value = { isLoading: false, topTalent: "The Alchemist" };
    renderAt(path);
    expect(screen.getByText("THE MISSION STEP")).toBeTruthy();
  });

  it("shows the locked notice when there is no top talent", () => {
    renderAt("/mission");
    expect(screen.getByText("Find your top talent first")).toBeTruthy();
    expect(screen.queryByText("THE MISSION STEP")).toBeNull();
  });

  it("shows neither the notice nor the step while the save is still being read", () => {
    sheet.value = { isLoading: true, topTalent: null };
    renderAt("/mission");
    expect(screen.queryByText("Find your top talent first")).toBeNull();
    expect(screen.queryByText("THE MISSION STEP")).toBeNull();
    expect(screen.getByRole("status")).toBeTruthy();
  });
});
