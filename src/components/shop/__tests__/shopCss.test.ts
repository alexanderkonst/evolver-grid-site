import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/pages/shop/Shop.css", "utf8");

/** Judge, row 8: at 1280px the hall ran off the right edge, because the two columns began at 880px of screen
 *  while the rails take 560px from 1024px up. The columns need the content area, not the screen. */
describe("Shop.css wide layout", () => {
  it("does not start two columns at 880px of screen on every width", () => {
    expect(css).not.toMatch(/@media \(min-width: 880px\) \{/);
  });

  it("starts two columns under the rails (880–1023px) or once the content area is 880px wide (1440px)", () => {
    expect(css).toMatch(/@media \(min-width: 880px\) and \(max-width: 1023px\), \(min-width: 1440px\) \{/);
  });
});

describe("Shop.css hall between 1200 and 1439px", () => {
  it("keeps the hall in two columns beside the rails, with a narrower arch", () => {
    expect(css).toMatch(/@media \(min-width: 1200px\) and \(max-width: 1439px\) \{\s*\.shop--hall \.shop__wrap \{[^}]*minmax\(0, 260px\)/);
  });
});
