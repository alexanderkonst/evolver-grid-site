// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({ useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: vi.fn() }) }));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null }));
vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ i18n: { language: "en" }, t: (key: string, opts?: Record<string, unknown>) => opts?.defaultValue ?? key }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
import { VillageMap } from "../VillageOf";
import { MAIN_PLACE_KEYS, createVillage } from "@/lib/villageCreate";

beforeEach(() => {
  window.matchMedia = window.matchMedia || ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList);
});
afterEach(cleanup);

describe("row 8e slice 2: open the map and the moon dial of a new village", () => {
  it("shows the village's name, its five main places as pins, the map art and the moon dial", () => {
    const village = createVillage({ name: "North Slope", line: "A small circle", creator_type: "player" })!;
    render(
      <MemoryRouter initialEntries={["/village/of/north-slope"]}>
        <Routes>
          <Route path="/village/of/:slug" element={<VillageMap village={village} />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("North Slope");
    expect(screen.getByTestId("village-map-art")).toBeTruthy();
    const pins = Array.from(screen.getByTestId("village-of").querySelectorAll(".vl-pins > li"));
    expect(pins.map((p) => p.getAttribute("data-place")).sort()).toEqual([...MAIN_PLACE_KEYS].sort());
    expect(screen.getByRole("complementary", { name: /Moon dial/ })).toBeTruthy();
  });

  it("issue #951: every enabled place is also a link in the places list, which is the phone menu, to the same address as its pin", () => {
    const village = createVillage({ name: "North Slope", line: "", creator_type: "player" })!;
    render(
      <MemoryRouter initialEntries={["/village/of/north-slope"]}>
        <Routes>
          <Route path="/village/of/:slug" element={<VillageMap village={village} />} />
        </Routes>
      </MemoryRouter>,
    );
    const list = within(screen.getByRole("navigation", { name: "Places" }));
    const hrefs = list.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect([...hrefs].sort()).toEqual(MAIN_PLACE_KEYS.map((k) => `/village/${k}`).sort());
    const pinHrefs = Array.from(screen.getByTestId("village-of").querySelectorAll(".vl-pins a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(pinHrefs);
  });
});
