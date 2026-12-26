/**
 * Row 9, judge 2026-12-25 09:10 MST, the /ai holomaps tour:
 *  - the step rail clipped mid-word and chips 10 to 12 were unreachable (a one-line scroller);
 *  - «Next →» showed a dark pill with an invisible label (`.hm button { color: inherit }` beat `.hm-go`).
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "../../../public/ai/holomaps.css"), "utf8");
const rule = (selector: string) => {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = css.match(new RegExp(`(?:^|\\n)${esc}\\s*\\{([^}]*)\\}`));
  return m ? m[1] : "";
};

describe("/ai holomaps rail and Next button", () => {
  it("the step rail wraps, so every chip is reachable and none is cut mid-word", () => {
    const steps = rule(".hm-steps");
    expect(steps).toMatch(/flex-wrap:\s*wrap/);
    expect(steps).not.toMatch(/overflow-x:\s*auto/);
  });

  it("the step chip may not be cut: it wraps its words inside a narrow screen", () => {
    expect(rule(".hm-step")).toMatch(/max-width:\s*100%/);
  });

  it("the button reset does not outrank the component classes (zero specificity)", () => {
    expect(css).not.toMatch(/\.hm button\s*\{/);
    expect(css).toMatch(/:where\(\.hm button\)\s*\{[^}]*color:\s*inherit/);
  });

  it("«Next →» keeps a light label on the dark fill", () => {
    const go = rule(".hm-go");
    expect(go).toMatch(/color:\s*var\(--text-primary-on\)/);
    expect(go).toMatch(/background:\s*var\(--fill-primary\)/);
  });
});
