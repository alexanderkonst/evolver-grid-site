import { describe, expect, it } from "vitest";
import { VILLAGE_MAP, VILLAGE_PLACES } from "@/data/villagePlaces";
import { LIGHT_FILES } from "@/lib/villageLight";
import {
  MAIN_PLACE_KEYS,
  brokenInvariants,
  createVillage,
  enabledPlaces,
  parseVillages,
  slugFromName,
  villageIssues,
} from "@/lib/villageCreate";

const made = (creator_type: "player" | "collective" | "author" = "player") => createVillage({ name: "North Slope", creator_type })!;

describe("row 8e slice 2: a created village", () => {
  it("makes a slug from the name", () => {
    expect(slugFromName("North Slope")).toBe("north-slope");
    expect(slugFromName("  --Café  Río!! ")).toBe("cafe-rio");
    expect(slugFromName("Деревня")).toBe("");
  });

  it("is born with the five main places on and the rest off (schema §6 step 4)", () => {
    const v = made();
    expect(v.places).toHaveLength(VILLAGE_PLACES.length);
    expect(enabledPlaces(v).map((p) => p.place_key).sort()).toEqual([...MAIN_PLACE_KEYS].sort());
    expect(v.places.filter((p) => !p.enabled)).toHaveLength(VILLAGE_PLACES.length - MAIN_PLACE_KEYS.length);
  });

  it("copies pins, routes and elements from the existing Village, never new ones (V4, V6)", () => {
    for (const e of made().places) {
      const p = VILLAGE_PLACES.find((x) => x.key === e.place_key)!;
      expect([e.pin_x, e.pin_y, e.route_ref, e.element, e.lock_rule_ref]).toEqual([p.x, p.y, p.to, p.element, "template"]);
    }
  });

  it("opens the map on the template frame and its lights", () => {
    const m = made().map;
    expect([m.frame_width, m.frame_height, m.focus_x, m.focus_y, m.night_image]).toEqual([1024, 1024, VILLAGE_MAP.focus.x, VILLAGE_MAP.focus.y, VILLAGE_MAP.image]);
    expect(m.lights).toEqual(LIGHT_FILES);
    expect(m.elements).toEqual(["ether", "air", "water", "fire", "earth"]);
  });

  it("opens the moon dial on the one shared moon with no events (V1)", () => {
    expect(made("collective").moon_dial).toEqual({ enabled: true, sky_source: "shared", finish: "moonlit", be_do_enabled: true, events: [] });
  });

  it("opens one empty Shop wing named like the village (V5)", () => {
    expect(made().shop).toEqual({ enabled: true, wing_slug: "north-slope", wing_name: "North Slope", default_skin: "lunar", ranking_mode: "daily_rotation" });
  });

  it("keeps every checked invariant", () => {
    for (const c of ["player", "collective", "author"] as const) expect(brokenInvariants(made(c))).toEqual([]);
  });

  it("refuses an empty name, the Village's own addresses and a long line (V7)", () => {
    expect(villageIssues({ name: "  ", creator_type: "player" })).toContain("name");
    expect(villageIssues({ name: "Village", creator_type: "player" })).toContain("slug-reserved");
    expect(villageIssues({ name: "Main", creator_type: "player" })).toContain("slug-reserved");
    expect(villageIssues({ name: "Деревня", creator_type: "player" })).toContain("slug");
    expect(villageIssues({ name: "Ok one", line: "x".repeat(71), creator_type: "player" })).toContain("line");
    expect(createVillage({ name: "Village", creator_type: "player" })).toBeNull();
  });

  it("reads back what was stored and drops a record that breaks an invariant", () => {
    const good = made();
    const bad = { ...made(), slug: "bad-one", moon_dial: { ...good.moon_dial, sky_source: "own" } };
    expect(parseVillages(JSON.stringify([good, bad, 7, null]))).toEqual([good]);
    expect(parseVillages("not json")).toEqual([]);
    expect(parseVillages(null)).toEqual([]);
  });
});
