// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({ useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: vi.fn() }) }));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null }));
vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ i18n: { language: "en" }, t: (key: string, opts?: Record<string, unknown>) => String(opts?.defaultValue ?? key).replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(opts?.[k] ?? "")) }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
// A guest with an empty save: Home, Co-working and Collective are closed on the main map, and so they are here.
vi.mock("@/hooks/useCharacterSheet", () => ({
  useCharacterSheet: () => ({ isLoading: false, userId: null, chain: [], victories: [], assets: { count: 0 } }),
}));
import VillageOf, { VillageMap } from "../VillageOf";
import { MAIN_PLACE_KEYS, VILLAGES_KEY, createVillage, loadVillages } from "@/lib/villageCreate";
import { VILLAGE_PLACES } from "@/data/villagePlaces";
import { openDoorOf } from "@/lib/placeRooms";
import { placeSaveFromSheet, placeState } from "@/lib/placeState";

beforeEach(() => {
  window.matchMedia = window.matchMedia || ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList);
});
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const renderMap = (name = "North Slope") => {
  const village = createVillage({ name, line: "", creator_type: "player" })!;
  render(
    <MemoryRouter initialEntries={["/village/of/x"]}>
      <Routes>
        <Route path="/village/of/:slug" element={<VillageMap village={village} />} />
      </Routes>
    </MemoryRouter>,
  );
};
const emptySave = () => placeSaveFromSheet({ chain: [], victories: [], assets: { count: 0 } } as never, new Date(), {});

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
    expect(pins.length).toBe(MAIN_PLACE_KEYS.length);
    const keys = Array.from(screen.getByTestId("village-of").querySelectorAll(".vl-pins [data-place]")).map((a) => a.getAttribute("data-place"));
    expect([...keys].sort()).toEqual([...MAIN_PLACE_KEYS].sort());
    expect(screen.getByRole("complementary", { name: /Moon dial/ })).toBeTruthy();
  });

  it("judge row 8e, fix 6: a place that is closed on the main map is closed here too, a pin and a list row with no link", () => {
    renderMap();
    const save = emptySave();
    const closed = MAIN_PLACE_KEYS.filter((k) => placeState(VILLAGE_PLACES.find((p) => p.key === k)!, save) === "closed");
    expect(closed.length).toBeGreaterThan(0);
    const root = screen.getByTestId("village-of");
    for (const k of closed) {
      const pin = root.querySelector(`.vl-pins a[data-place="${k}"]`)!;
      expect(pin.getAttribute("aria-disabled")).toBe("true");
      expect(pin.getAttribute("href")).toBeNull();
      expect(root.querySelector(`.vl-pins li[data-place-state="closed"] a[data-place="${k}"]`)).toBeTruthy();
      const row = within(screen.getByRole("navigation", { name: "Places" })).queryByRole("link", { name: new RegExp(`^${VILLAGE_PLACES.find((p) => p.key === k)!.name}`, "i") });
      // a closed row is aria-disabled and carries no address
      expect(row?.getAttribute("href") ?? null).toBeNull();
    }
  });

  it("judge row 8e, second pass: the five-place pin set keeps a closed place closed, never an open link, and an open place never loses its link", () => {
    renderMap();
    const root = screen.getByTestId("village-of");
    const save = emptySave();
    for (const k of MAIN_PLACE_KEYS) {
      const place = VILLAGE_PLACES.find((p) => p.key === k)!;
      const state = placeState(place, save);
      const li = root.querySelector(`.vl-pins li:has(a[data-place="${k}"])`)!;
      expect(li.getAttribute("data-place-state")).toBe(state);
      const a = li.querySelector("a")!;
      if (state === "closed" && !openDoorOf(place)) {
        expect(a.getAttribute("href")).toBeNull();
        expect(a.getAttribute("aria-disabled")).toBe("true");
      } else {
        expect(a.getAttribute("href")).toBeTruthy();
      }
    }
  });

  it("judge row 8e, fix 2: every place that is open is a link with an address, on the pin and in the list, to the same address", () => {
    renderMap();
    const root = screen.getByTestId("village-of");
    const pinLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>(".vl-pins a[href]"));
    expect(pinLinks.length).toBeGreaterThan(0);
    const listLinks = Array.from(within(screen.getByRole("navigation", { name: "Places" })).queryAllByRole("link")).filter((a) => a.getAttribute("href"));
    expect(listLinks.map((a) => a.getAttribute("href")).sort()).toEqual(pinLinks.map((a) => a.getAttribute("href")).sort());
    // every pin sits in a PlaceState li: the Lunar skin lifts the label above the map image only from `data-place-state`
    for (const li of Array.from(root.querySelectorAll(".vl-pins > li"))) expect(li.getAttribute("data-place-state")).toBeTruthy();
  });

  it("judge row 8e, fix 7: the heading wears the class that keeps it clear of the moon dial, for a 40-character name", () => {
    renderMap("N".repeat(40));
    const head = screen.getByRole("heading", { level: 1 });
    expect(head.textContent).toBe("N".repeat(40));
    expect(head.closest("header")?.className).toContain("vo-head");
  });
});

const renderForm = () =>
  render(
    <MemoryRouter initialEntries={["/village/of"]}>
      <Routes>
        <Route path="/village/of/:slug?" element={<VillageOf />} />
      </Routes>
    </MemoryRouter>,
  );

describe("row 8e, judge fixes on the create form", () => {
  it("fix 5: a name of 41 characters is refused with the message, never cut", () => {
    renderForm();
    const input = screen.getByLabelText(/Village name/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "B".repeat(41) } });
    expect(input.value.length).toBe(41);
    fireEvent.click(screen.getByRole("button", { name: "Create the village" }));
    expect(screen.getByRole("alert").textContent).toBe("The name can be 40 characters at most. Yours has 41.");
    expect(loadVillages()).toEqual([]);
  });

  it("judge row 8e, second pass: a 60-character name shows the error at once, before any submit, and nothing is cut or saved", () => {
    renderForm();
    const input = screen.getByLabelText(/Village name/) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "C".repeat(60) } });
    expect(input.value.length).toBe(60);
    expect(screen.getByText("60 / 40")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe("The name can be 40 characters at most. Yours has 60.");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("button", { name: "Create the village" }).getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Create the village" }));
    expect(screen.getAllByRole("alert").length).toBe(1);
    expect(loadVillages()).toEqual([]);
    // back to 40: the error goes away
    fireEvent.change(input, { target: { value: "C".repeat(40) } });
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("fix 5: a name of exactly 40 characters is created whole", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/Village name/), { target: { value: "B".repeat(40) } });
    fireEvent.click(screen.getByRole("button", { name: "Create the village" }));
    expect(loadVillages().map((v) => v.name)).toEqual(["B".repeat(40)]);
    expect(window.localStorage.getItem(VILLAGES_KEY)).toContain("B".repeat(40));
  });

  it("fix 3: the form is styled like the Village (its own classes, not browser-default controls)", () => {
    renderForm();
    expect(screen.getByLabelText(/Village name/).className).toContain("vo-input");
    expect(screen.getByRole("button", { name: "Create the village" }).className).toContain("vl-enter");
    expect(screen.getByTestId("village-of-create").className).toContain("vl-root");
  });

  it("a name with no Latin letters says why, instead of a bare refusal", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/Village name/), { target: { value: "Деревня" } });
    fireEvent.click(screen.getByRole("button", { name: "Create the village" }));
    expect(screen.getByRole("alert").textContent).toMatch(/Latin letters/);
  });
});
