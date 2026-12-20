import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import i18n from "@/i18n/config";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import ru from "@/locales/ru/common.json";
import PriceSelect from "@/components/shop/PriceSelect";
import { PRICE_LADDER } from "@/lib/shopPrices";

const render = (props: Parameters<typeof PriceSelect>[0]) => renderToStaticMarkup(createElement(PriceSelect, props));
const options = (html: string) => [...html.matchAll(/<option value="([^"]*)"[^>]*>([^<]*)<\/option>/g)].map((m) => [m[1], m[2]]);

/** docs/specs/shop/editor.md §10, the cold-agent price test. */
describe("PriceSelect", () => {
  it("is a native select with the whole ladder, and «Free (0)» first for the AI way", () => {
    const html = render({ way: "ai", value: 0, onChange: () => {} });
    expect(html).toContain("<select");
    const opts = options(html);
    expect(opts.map(([v]) => v)).toEqual(PRICE_LADDER.map(String));
    expect(opts[0][1]).toBe("Free (0)");
    expect(opts[opts.length - 1][1]).toBe("$6,765");
    expect(html).not.toContain('type="number"');
  });

  it("offers «Not offered» first for the other two ways, and labels each in the owner's voice", () => {
    const author = render({ way: "author", value: null, onChange: () => {} });
    expect(options(author)[0]).toEqual(["", "Not offered"]);
    expect(author).toContain("What it costs to take this with me");
    const container = render({ way: "container", value: null, onChange: () => {} });
    expect(container).toContain("What it costs to take this in my container");
    expect(render({ way: "ai", value: 0, onChange: () => {} })).toContain("What it costs to take this with my AI");
  });

  it("shows the currency note and the size hint, and never fills the field from the hint", () => {
    const html = render({ way: "ai", value: 0, onChange: () => {} });
    expect(html).toContain("USD, one time.");
    expect(html).toContain("A small step: 1 to 3.");
    expect(html).toMatch(/<option value="0" selected/);
  });

  it("a live price off the ladder (555) is read-only, with «Choose a step»", () => {
    const html = render({ way: "author", value: 555, onChange: () => {} });
    expect(html).not.toContain("<select");
    expect(html).toContain("Current price $555 (not on the ladder)");
    expect(html).toContain("Choose a step");
  });

  it("an error stands under the field as an alert", () => {
    const html = render({ way: "container", value: 8, onChange: () => {}, error: "Raise “In my container”: it cannot cost less than “With me”." });
    expect(html).toContain('role="alert"');
    expect(html).toContain('aria-invalid="true"');
  });
});

/** Judge, row 8: «Free (0)» stayed English inside the RU and ES dropdowns. */
describe("PriceSelect in other languages", () => {
  it.each([["ru", "Бесплатно (0)"], ["es", "Gratis (0)"]])("%s reads the first step as %s", async (lang, free) => {
    await i18n.changeLanguage(lang);
    try {
      const opts = options(render({ way: "ai", value: 0, onChange: () => {} }));
      expect(opts[0]).toEqual(["0", free]);
      expect(opts.map(([v]) => v)).toEqual(PRICE_LADDER.map(String));
    } finally {
      await i18n.changeLanguage("en");
    }
  });

  it("the hall's three ways and the Market's open-door tag exist in en, es and ru, and the hall headline does not repeat «Shop»", () => {
    for (const d of [en, es, ru] as Array<Record<string, any>>) {
      for (const way of ["ai", "author", "container"]) {
        expect(d.shop.hall.ways[way].name.length).toBeGreaterThan(0);
        for (const part of ["forWhom", "how", "when", "before", "after"] as const) expect(d.shop.hall.ways[way][part].length).toBeGreaterThan(0);
      }
      expect(d.village.state.openDoor.market.length).toBeGreaterThan(0);
      expect(d.shop.price.free0).toMatch(/\(0\)$/);
    }
    expect(en.shop.hall.headline).not.toMatch(/shop/i);
    expect(ru.shop.hall.headline).not.toMatch(/магазин/i);
    expect(es.shop.hall.headline).not.toMatch(/tienda/i);
  });
});
