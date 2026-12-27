import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { VILLAGE_PLACES, getVillagePlace } from "@/data/villagePlaces";
import { PLACE_ROOMS } from "@/data/placeRooms";
import { emptyPlaceSave, placeSaveFromSheet, placeState } from "@/lib/placeState";
import { getPageTitle } from "@/lib/pageTitles";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";

/** Rows 8d and 29 (#956): the Waterfall is a Village room, its pin sits in the Water quarter, the chest opens once the top talent is saved. */
const waterfall = getVillagePlace("waterfall")!;

describe("Waterfall place", () => {
  it("is a Water place at about (22, 30), one of twelve", () => {
    expect(waterfall.element).toBe("water");
    expect(waterfall.x).toBe(22);
    expect(waterfall.y).toBe(30);
    expect(VILLAGE_PLACES).toHaveLength(12);
  });

  it("keeps 12% from every neighbour and clears the phone moon (y >= 28)", () => {
    expect(waterfall.y).toBeGreaterThanOrEqual(28);
    for (const p of VILLAGE_PLACES.filter((x) => x.key !== "waterfall")) {
      expect(Math.hypot(p.x - waterfall.x, p.y - waterfall.y), p.key).toBeGreaterThanOrEqual(12);
    }
  });

  it("is a Village scene with art, not a page of its own: its art exists for night, day and lunar", () => {
    expect(waterfall.image).toBe("/game/village/waterfall-chest.webp");
    for (const dir of ["", "day/", "lunar/"]) {
      expect(existsSync(resolve(process.cwd(), "public/game/village", dir + "waterfall-chest.webp")), dir).toBe(true);
    }
    expect(waterfall.to).toBe("/village/waterfall");
  });

  it("is closed for a guest and open once the top talent is saved, like the House", () => {
    expect(placeState(waterfall, emptyPlaceSave(new Date("2026-12-27T12:00:00Z")))).toBe("closed");
    const saved = placeSaveFromSheet({ chain: [{ id: "find-top-talent", done: true }] });
    expect(placeState(waterfall, saved)).not.toBe("closed");
    expect(waterfall.rule.opens).toBe(getVillagePlace("house")!.rule.opens);
  });

  it("has a room so the ROOMS panel is not empty, and says its name and lock line in RU, EN and ES", () => {
    expect(PLACE_ROOMS.waterfall?.length).toBeGreaterThan(0);
    for (const [lang, c] of [["en", en], ["ru", ru], ["es", es]] as const) {
      const v = c.village as unknown as Record<string, Record<string, Record<string, string>>>;
      expect(v.place.waterfall.name, lang).toBeTruthy();
      expect(v.place.waterfall.open, lang).toBeTruthy();
      expect(v.place.waterfall.empty, lang).toBeTruthy();
      expect(v.closed.waterfall as unknown as string, lang).toBeTruthy();
      for (const room of PLACE_ROOMS.waterfall ?? []) expect(v.room[room.id].closed, `${lang}/${room.id}`).toBeTruthy();
    }
  });

  it("the Village tab title is not swapped for the generic one on its rooms", () => {
    expect(getPageTitle("/village/waterfall")).toBe("The Digital Village");
  });
});
