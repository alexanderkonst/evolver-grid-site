// @vitest-environment jsdom
/**
 * Row 9, judge 2026-12-25 20:30 MST: placeholders live on /ai.
 *  - three «Screenshot coming» cards in the Console section;
 *  - «Open slot: not written yet» in the holomaps (the Values and Links between AIs cards, the empty
 *    «Typical duration» field of the transition card, and every other empty line the tour draws).
 * A stranger sees only what is written. What is not written yet stays out of sight until it is.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";

const root = resolve(__dirname, "../../..");
const html = readFileSync(resolve(root, "public/ai/index.html"), "utf8");
const js = readFileSync(resolve(root, "public/ai/holomaps.js"), "utf8");

const PLACEHOLDER = /Open slot|Not yet a map|Screenshot coming|placeholder|not recorded yet/i;

/** Visible text of the page: drops <style>, <script>, comments and any element carrying `hidden`. */
const visibleText = (src: string) => {
  const doc = new DOMParser().parseFromString(src, "text/html");
  doc.querySelectorAll("style, script, [hidden]").forEach((n) => n.remove());
  return doc.body.innerHTML.replace(/<!--[\s\S]*?-->/g, "");
};

describe("/ai shows no placeholder", () => {
  it("the static page has no «Screenshot coming» card in sight", () => {
    expect(visibleText(html)).not.toMatch(PLACEHOLDER);
  });

  it("the page source carries no placeholder card at all, hidden or not (judge FAIL #6, 2026-12-26)", () => {
    const source = html.replace(/<!--[\s\S]*?-->/g, "");
    expect(source).not.toMatch(/Screenshot coming|Screenshot placeholder/i);
    expect(source).not.toMatch(/class="x-shot"/);
  });

  describe("the holomaps tour", () => {
    let hm: HTMLElement;
    const click = (sel: string) => {
      const el = hm.querySelector<HTMLElement>(sel);
      expect(el, sel).not.toBeNull();
      el!.click();
    };
    beforeEach(() => {
      document.body.innerHTML = '<div id="hm-root"></div>';
      hm = document.getElementById("hm-root")!;
      new Function(js)();
    });

    it("the entrance shows the three maps and no «Open slot» card", () => {
      expect(hm.querySelectorAll(".hm-card")).toHaveLength(3);
      expect(hm.innerHTML).not.toMatch(PLACEHOLDER);
    });

    it("no step of any map, nor either transition card, shows «Open slot»", () => {
      const seen: string[] = [];
      for (let map = 0; map < 3; map++) {
        document.body.innerHTML = '<div id="hm-root"></div>';
        hm = document.getElementById("hm-root")!;
        new Function(js)();
        click(`[data-act="open"][data-map="${map}"]`);
        const steps = map === 2 ? 12 : 5;
        for (let s = 1; s <= steps; s++) {
          click(`[data-act="step"][data-step="${s}"]`);
          seen.push(hm.querySelector("#hm-panel")!.innerHTML);
          if (s === 11) {
            click('[data-act="zoom-switch"]');
            seen.push(hm.querySelector("#hm-panel")!.innerHTML);
          }
        }
      }
      expect(seen.length).toBe(5 + 5 + 13);
      for (const panel of seen) expect(panel).not.toMatch(PLACEHOLDER);
    });

    it("the transition card keeps every written field and drops the empty ones", () => {
      click('[data-act="open"][data-map="2"]');
      click('[data-act="step"][data-step="11"]');
      const terms = [...hm.querySelectorAll(".hm-tcard dt")].map((d) => d.textContent);
      expect(terms).not.toContain("Typical duration");
      expect(terms).toContain("Transition goals");
      expect(terms).toContain("Risks and mitigation strategies");
    });

    it("the Our AI now reading still names the two aspects it has placed", () => {
      click('[data-act="open"][data-map="2"]');
      click('[data-act="step"][data-step="8"]');
      const panel = hm.querySelector("#hm-panel")!.textContent ?? "";
      expect(panel).toContain("Corpus");
      expect(panel).toContain("Checking of my work");
    });
  });
});
