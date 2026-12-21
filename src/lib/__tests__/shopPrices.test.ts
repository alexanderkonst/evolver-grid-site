import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_PRICES,
  PRICE_LADDER,
  checkPrices,
  formatPrice,
  isPriceStep,
  optionLabel,
  visitorPrice,
} from "@/lib/shopPrices";

/** docs/specs/shop/editor.md §10: the dropdown is the Fibonacci ladder, twenty values, nothing else can be typed. */
describe("the price ladder", () => {
  it("is the twenty values of editor.md §10, in order", () => {
    expect([...PRICE_LADDER]).toEqual([0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765]);
  });

  it("is Fibonacci: from 2 on, each step is the sum of the two before it", () => {
    for (let i = 4; i < PRICE_LADDER.length; i += 1) expect(PRICE_LADDER[i]).toBe(PRICE_LADDER[i - 1] + PRICE_LADDER[i - 2]);
  });

  it("is the head of the long ladder the generator checks (scripts/button-chains.ts): one list for the editor and the registry", () => {
    const src = readFileSync(resolve(__dirname, "../../../scripts/button-chains.ts"), "utf8");
    const long = /export const LADDER = \[([^\]]+)\]/.exec(src)![1].split(",").map((n) => Number(n.trim()));
    expect(long.slice(0, PRICE_LADDER.length)).toEqual([...PRICE_LADDER]);
  });

  it("knows a step from a number that is not one", () => {
    expect(isPriceStep(13)).toBe(true);
    for (const bad of [14, 555, 1111, -1, 1.5, 10946, "13", null, undefined]) expect(isPriceStep(bad), String(bad)).toBe(false);
  });

  it("shows a price as «$13», zero as «Free», and the option for zero as «Free (0)»", () => {
    expect(formatPrice(13)).toBe("$13");
    expect(formatPrice(1597)).toBe("$1,597");
    expect(formatPrice(0)).toBe("Free");
    expect(optionLabel(0)).toBe("Free (0)");
    expect(optionLabel(6765)).toBe("$6,765");
    expect(optionLabel(0, "Бесплатно (0)")).toBe("Бесплатно (0)");
    expect(optionLabel(13, "Бесплатно (0)")).toBe("$13");
  });
});

describe("checkPrices (rules 1 and 2)", () => {
  const p = (a: number | null, b: number | null, c: number | null) => ({ price_ai: a, price_author: b, price_container: c });

  it("the default is free with my AI and the other two ways not offered", () => {
    expect(DEFAULT_PRICES).toEqual(p(0, null, null));
    expect(checkPrices(DEFAULT_PRICES)).toEqual({ ok: true });
  });

  it("accepts an order that rises, or stays level", () => {
    expect(checkPrices(p(5, 55, 144))).toEqual({ ok: true });
    expect(checkPrices(p(8, 8, 8))).toEqual({ ok: true });
  });

  it("refuses 14 and names the field to change", () => {
    expect(checkPrices(p(14, null, null))).toEqual({ ok: false, reason: "off-ladder", field: "ai" });
    expect(checkPrices(p(5, 55, 150))).toEqual({ ok: false, reason: "off-ladder", field: "container" });
  });

  it("refuses an order that breaks, naming the dearer way that sits too low", () => {
    expect(checkPrices(p(55, 21, null))).toEqual({ ok: false, reason: "order", field: "author", other: "ai" });
    expect(checkPrices(p(5, 55, 21))).toEqual({ ok: false, reason: "order", field: "container", other: "author" });
  });

  it("skips a way that is not offered when it checks the order", () => {
    expect(checkPrices(p(5, null, 8))).toEqual({ ok: true });
    expect(checkPrices(p(13, null, 8))).toEqual({ ok: false, reason: "order", field: "container", other: "ai" });
  });

  it("a live price off the ladder (555) is refused until a step is chosen", () => {
    expect(checkPrices(p(0, 555, null))).toEqual({ ok: false, reason: "off-ladder", field: "author" });
  });
});

describe("what a visitor sees (rule 7: payment is not built)", () => {
  const before = new Date("2026-12-30T12:00:00Z");
  const after = new Date("2027-01-06T12:00:00Z");
  it("free is free, a way that is not offered is not offered, a paid way opens after 5 January", () => {
    expect(visitorPrice(0, before)).toBe("free");
    expect(visitorPrice(null, before)).toBe("not-offered");
    expect(visitorPrice(55, before)).toBe("opens-later");
    expect(visitorPrice(55, after)).toBe("price");
  });
});
