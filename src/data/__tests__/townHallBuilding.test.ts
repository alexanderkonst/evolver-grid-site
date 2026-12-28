import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { TOWN_HALL_BUILDING, getVillagePlace } from "@/data/villagePlaces";

/** Row 32 judge fix (2026-12-28): the «Town Hall» pin and the tap box sit on the painted building, not on the tower below it. */
const box = JSON.parse(readFileSync(resolve(__dirname, "../../../public/game/village/town-hall-layer/box.json"), "utf8")) as {
  frame: [number, number];
  box_x0y0x1y1: [number, number, number, number];
};
const pct = (v: number, of: number) => (v / of) * 100;
const [x0, y0, x1, y1] = box.box_x0y0x1y1;
const [fw, fh] = box.frame;

describe("the Town Hall on the map", () => {
  it("the tap box covers the whole painted building", () => {
    expect(TOWN_HALL_BUILDING.left).toBeLessThanOrEqual(pct(x0, fw));
    expect(TOWN_HALL_BUILDING.top).toBeLessThanOrEqual(pct(y0, fh));
    expect(TOWN_HALL_BUILDING.left + TOWN_HALL_BUILDING.width).toBeGreaterThanOrEqual(pct(x1, fw));
    expect(TOWN_HALL_BUILDING.top + TOWN_HALL_BUILDING.height).toBeGreaterThanOrEqual(pct(y1, fh));
  });

  it("the tap box stays off the Aether crystal (x 498-557 of 1024)", () => {
    expect(TOWN_HALL_BUILDING.left).toBeGreaterThanOrEqual(pct(557, fw) - 1.0);
  });

  it("the pin is on the building (the compound's tower is ~180 px lower, at y 29 %)", () => {
    const pin = getVillagePlace("town-hall")!;
    expect(pin.x).toBeGreaterThan(pct(x0, fw));
    expect(pin.x).toBeLessThan(pct(x1, fw));
    expect(pin.y).toBeGreaterThan(pct(y0, fh));
    expect(pin.y).toBeLessThan(pct(y1, fh));
  });
});
