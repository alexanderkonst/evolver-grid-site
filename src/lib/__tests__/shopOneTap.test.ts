import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";
import { EXAMPLE_PRICES, checkPrices, isPriceStep } from "@/lib/shopPrices";

const read = (p: string) => readFileSync(p, "utf8");
const locales = { en, es, ru } as const;

/** Roadmap row 8, judge pass 2 (docs/02-strategy/judge-verdicts.md#row-8). */
describe("row 8: the Shop is one tap from the map", () => {
  const village = read("src/pages/Village.tsx");

  it("a closed place with an open door leads through the door, on the pin and in the list", () => {
    expect(village).toMatch(/const pinHref = \(p: VillagePlace, state: PlaceStateName\) =>/);
    expect(village.match(/to=\{pinHref\(p, shown\[i\]\)\}/g)).toHaveLength(2);
    expect(village).toMatch(/<Link to=\{pinHref\(p, shown\[i\]\)\}>/);
    expect(village).not.toMatch(/to=\{pinTo\(p\)\}/);
  });

  it("the Market hall does not say «Not open yet» over its open door, and ENTER leads through the door", () => {
    expect(village).toMatch(/const sceneState: PlaceStateName = lastDoor \? "open" : lastState;/);
    expect(village).toMatch(/to=\{enterTo\}/);
    expect(village).toMatch(/lastState === "closed" && !lastDoor && !lastPending/);
  });
});

describe("row 8: the Shop hall shows a price on its first screen", () => {
  it("the example is three steps of the ladder, in the order of rule 2", () => {
    for (const v of Object.values(EXAMPLE_PRICES)) expect(isPriceStep(v)).toBe(true);
    expect(checkPrices({ price_ai: EXAMPLE_PRICES.ai, price_author: EXAMPLE_PRICES.author, price_container: EXAMPLE_PRICES.container })).toEqual({ ok: true });
  });

  it("the hall puts the ladder line under the title and a price on every way", () => {
    const hall = read("src/pages/shop/ShopHall.tsx");
    expect(hall).toMatch(/data-testid="shop-ladder"/);
    expect(hall).toMatch(/data-testid=\{`shop-example-\$\{way\}`\}/);
    const title = hall.indexOf('id="shop-title"');
    expect(hall.indexOf('data-testid="shop-ladder"')).toBeGreaterThan(title);
    expect(hall.indexOf('data-testid="shop-ladder"')).toBeLessThan(hall.indexOf('data-testid="shop-arch"'));
  });

  it.each(Object.keys(locales))("%s has the ladder line, the example caption and the door lines", (l) => {
    const d = locales[l as keyof typeof locales] as typeof en;
    expect(d.shop.hall.ladder).toContain("$6,765");
    expect(d.shop.hall.example.length).toBeGreaterThan(0);
    expect(d.village.doorLine.market.length).toBeGreaterThan(0);
    expect(d.village.enterDoor.market.length).toBeGreaterThan(0);
  });

  it("RU and ES say the first step in their own word", () => {
    expect(ru.shop.hall.ladder).toContain("Бесплатно");
    expect(es.shop.hall.ladder).toContain("Gratis");
  });
});

describe("row 8: the closed rows of the Market's side pane", () => {
  const panel = read("src/components/game/SectionsPanel.tsx");

  it("each closed row has its own line, not the place's line copied", () => {
    expect(panel).toMatch(/lockedHint: marketRowLine\(s\.id\)/);
    expect(panel).not.toMatch(/lockedHint: marketClosedLine/);
    const keys = ["overview", "my-products", "market-ignite", "market-public-page"];
    for (const l of Object.keys(locales)) {
      const room = (locales[l as keyof typeof locales] as unknown as { village: { room: Record<string, { closed: string }> } }).village.room;
      const lines = keys.map((k) => room[k].closed);
      expect(new Set(lines).size).toBe(keys.length);
    }
  });

  it("a locked row has a lock mark and a space between its name and its line", () => {
    expect(panel).toMatch(/import \{[^}]*\bLock\b[^}]*\} from "lucide-react"/);
    expect(panel).toMatch(/data-testid="rail-row-lock"/);
    expect(panel).toMatch(/rail-row-name">\{sectionText\}<\/span>[\s\S]*?isLocked && section\.lockedHint && \(\s*<>\s*\{" "\}/);
  });

  it("the Market pane's closed rooms carry a lock mark too", () => {
    const pane = read("src/components/game/PlaceRoomsPane.tsx");
    expect(pane).toMatch(/row\.state === "closed" \? <Lock aria-hidden="true"/);
  });
});
