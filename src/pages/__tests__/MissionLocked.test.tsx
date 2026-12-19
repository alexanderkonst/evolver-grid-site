// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * #639 item 7: the locked mission routes (/mission, /discover-mission, /zone-of-genius/mission).
 * A saved top talent goes straight to /mission-discovery; without one, the locked notice; while the
 * save is still being read, neither (no flash of the lock).
 */

const sheet = vi.hoisted(() => ({ topTalent: null as string | null, isLoading: false }));
const guest = vi.hoisted(() => ({ name: null as string | null }));

vi.mock("@/hooks/useCharacterSheet", () => ({ useCharacterSheet: () => sheet }));
vi.mock("@/lib/firstVisit", () => ({ readGuestTalentName: () => guest.name }));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string, opts?: { defaultValue?: string }) => opts?.defaultValue ?? key }),
}));

import MissionLocked from "@/pages/MissionLocked";

const at = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/mission" element={<MissionLocked />} />
        <Route path="/discover-mission" element={<MissionLocked />} />
        <Route path="/zone-of-genius/mission" element={<MissionLocked />} />
        <Route path="/mission-discovery" element={<p>MISSION DISCOVERY</p>} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  sheet.topTalent = null;
  sheet.isLoading = false;
  guest.name = null;
});

describe("MissionLocked (#639)", () => {
  it.each(["/mission", "/discover-mission", "/zone-of-genius/mission"])("%s with a saved top talent goes straight to /mission-discovery", (path) => {
    sheet.topTalent = "Signal-to-Form Forging";
    at(path);
    expect(screen.getByText("MISSION DISCOVERY")).toBeTruthy();
    expect(screen.queryByTestId("moon-notice")).toBeNull();
  });

  it("a guest with a top talent on this browser goes there too (the route asks them to sign in)", () => {
    guest.name = "Signal-to-Form Forging";
    at("/mission");
    expect(screen.getByText("MISSION DISCOVERY")).toBeTruthy();
  });

  it("without a top talent it is the locked notice, with a way to find it", () => {
    at("/mission");
    expect(screen.getByTestId("moon-notice")).toBeTruthy();
    expect(screen.getByText("Find your top talent first")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Find your top talent" })).toBeTruthy();
    expect(screen.queryByText("MISSION DISCOVERY")).toBeNull();
  });

  it("while the save is being read it shows neither the lock nor the mission", () => {
    sheet.isLoading = true;
    at("/mission");
    expect(screen.getByTestId("moon-notice-loading")).toBeTruthy();
    expect(screen.queryByTestId("moon-notice")).toBeNull();
    expect(screen.queryByText("MISSION DISCOVERY")).toBeNull();
  });
});
