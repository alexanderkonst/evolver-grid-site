// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { VILLAGE_PLACES } from "@/data/villagePlaces";
import { SHOP_ROUTE } from "@/data/placeRooms";
import { doorPlaceLine, openDoorOf } from "@/lib/placeRooms";

/**
 * Judge FAIL #3 on row 4 (2026-12-25 20:30 MST): the village chip read «Market · Shop open» while the rail's
 * Market button was disabled and /market was the 404 page. One place, one truth: wherever the Market is
 * closed but its Shop stands open, every surface (map, rail, top bar, URL) lets the player walk into the Shop.
 */
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signOut: () => Promise.resolve(),
    },
  },
}));
vi.mock("@/components/SoundCloudMinimalPlayer", () => ({ default: () => null }));
vi.mock("@/components/game/MoonMedallion", () => ({ default: () => null }));
vi.mock("@/hooks/useSoulColors", () => ({
  useSoulColors: () => ({ hasSoulColors: false, ringGradient: null, glowColor: null }),
}));
vi.mock("@/contexts/SkinContext", () => ({ useSkin: () => ({ skin: "lunar", setSkin: () => {} }) }));
vi.mock("@/hooks/usePlaceStates", () => ({
  usePlaceStates: () => ({ states: VILLAGE_PLACES.map(() => "closed"), ready: true }),
}));

import SpacesRail from "@/components/game/SpacesRail";
import Navigation from "@/components/Navigation";

const allClosed = VILLAGE_PLACES.map(() => "closed" as const);

const rail = () =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={["/village"]}>
      <SpacesRail placeStates={allClosed} />
    </MemoryRouter>,
  );

const chip = (html: string, key: string) => html.match(new RegExp(`<button[^>]*data-place="${key}"[^>]*>[\\s\\S]*?</button>`))?.[0] ?? "";
const openTag = (el: string) => el.match(/^<[^>]+>/)?.[0] ?? "";

describe("the Market's open Shop door, on every surface", () => {
  it("the Market has exactly one door that stands open: the Shop", () => {
    const market = VILLAGE_PLACES.find((p) => p.key === "market")!;
    expect(openDoorOf(market)?.to).toBe(SHOP_ROUTE);
    // No other place has an always-open door, so no other chip changes.
    expect(VILLAGE_PLACES.filter((p) => openDoorOf(p)).map((p) => p.key)).toEqual(["market"]);
  });

  it("rail: a closed Market is not disabled, says «Shop open», and the other closed places stay locked", () => {
    const html = rail();
    const market = openTag(chip(html, "market"));
    expect(market).not.toContain('aria-disabled="true"');
    expect(market).toContain('data-place-door="shop"');
    expect(chip(html, "market")).toContain("Shop open");
    expect(chip(html, "market")).not.toContain("Not open yet");
    expect(openTag(chip(html, "workshop"))).toContain('aria-disabled="true"');
  });

  it("top bar: a closed Market is a link to the Shop, not a locked button", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/village"]}>
        <Navigation />
      </MemoryRouter>,
    );
    const li = html.match(/<li[^>]*data-place="market"[^>]*>[\s\S]*?<\/li>/)?.[0] ?? "";
    expect(li).toContain(`href="${SHOP_ROUTE}"`);
    expect(li).not.toContain("<button");
    expect(li).toContain("Shop open");
  });

  it("map: under «Shop open» the line says what is open, not «Opens when…» (no contradiction in one row)", () => {
    const market = VILLAGE_PLACES.find((p) => p.key === "market")!;
    const workshop = VILLAGE_PLACES.find((p) => p.key === "workshop")!;
    expect(doorPlaceLine(market, "closed")).toBe("The Shop is open to everyone. The rest of the Market opens when your offer is saved.");
    expect(doorPlaceLine(market, "closed")).not.toMatch(/^Opens when/);
    // An open Market and a closed place with no open door keep their own lines.
    expect(doorPlaceLine(market, "open")).toBe("Your shop and others'.");
    expect(doorPlaceLine(workshop, "closed")).toMatch(/^Opens when/);
  });

  it("the village row uses that line wherever the Market's door stands open", () => {
    const village = readFileSync("src/pages/Village.tsx", "utf8");
    // One line source (stationLine, #943) feeds the hover hint and both list rows; outside the
    // Quest Board's call it goes through doorPlaceLine, which keeps placeLine for a place with no door.
    expect(village).toMatch(/const stationLine = [^;]*: doorPlaceLine\(p, state, t, signedIn === true, playerName\);/);
    expect(village.match(/stationLine\(/g)).toHaveLength(3);
    // The only bare placeLine left is the last-place line, which handles the door itself (lastDoor).
    expect(village.match(/\? placeLine\(/g)).toHaveLength(1);
  });

  it("the URL /market leads into the Shop, not the 404 page", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    // App keeps the literal (importing SHOP_ROUTE would pull the course data into the entry chunk); it must equal it.
    expect(app).toContain(`<Route path="/market" element={<Navigate to="${SHOP_ROUTE}" replace />} />`);
  });
});
