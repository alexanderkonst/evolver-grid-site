import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, def?: string | Record<string, unknown>) => (typeof def === "string" ? def : String(def?.defaultValue ?? "")),
  }),
}));

// One clock, same component as the village: here a probe that prints the props the stage hands it.
vi.mock("@/components/game/BiologicClock", () => ({
  useClockFinishValue: () => "moonlit",
  default: (p: { size?: string; tickMs?: number; placement?: string }) => (
    <div className="bio-clock" data-probe data-size={p.size ?? "none"} data-tick={p.tickMs} data-placement={p.placement} />
  ),
}));
vi.mock("@/components/game/GameShellV2", () => ({
  default: (p: { children: unknown; hideLogo?: boolean; defaultRailMinimized?: boolean; defaultSectionsPanelClosed?: boolean; hideSectionsPane?: boolean }) => (
    <div data-shell data-hide-logo={String(!!p.hideLogo)} data-rail-min={String(!!p.defaultRailMinimized)} data-pane2-closed={String(!!p.defaultSectionsPanelClosed)} data-no-pane2={String(!!p.hideSectionsPane)}>
      {p.children as never}
    </div>
  ),
}));

import ClockStagePage, { ClockStage } from "../ClockStagePage";
import { STAGE_RESERVE_PX, STAGE_SIZE_CSS, STAGE_SIZE_FALLBACK_CSS, stageSizeRules } from "@/lib/clockStage";

const stage = () => renderToStaticMarkup(<MemoryRouter><ClockStage /></MemoryRouter>);

describe("ClockStagePage (spec «iPad clock stage», architecture)", () => {
  it("sits inside GameShellV2: logo hidden, rail folded, pane 2 closed", () => {
    const html = renderToStaticMarkup(<MemoryRouter><ClockStagePage /></MemoryRouter>);
    expect(html).toContain('data-hide-logo="true"');
    expect(html).toContain('data-rail-min="true"');
    expect(html).toContain('data-pane2-closed="true"');
  });

  it("asks the shell for no pane 2 at all: no empty column, no expand strip (issue #626)", () => {
    const html = renderToStaticMarkup(<MemoryRouter><ClockStagePage /></MemoryRouter>);
    expect(html).toContain('data-no-pane2="true"');
  });

  it("renders one BiologicClock, ticking once a minute; its size comes from rules, not an inline value (#652)", () => {
    const html = stage();
    expect(html.match(/data-probe/g)).toHaveLength(1);
    expect(html).toContain('data-tick="60000"');
    expect(html).toContain('data-size="none"'); // an inline --bc-size cannot sit behind @supports
    expect(html).toContain(`--stage-reserve:${STAGE_RESERVE_PX}px`);
    // the rules: the fallback always applies, the container-unit fit only inside @supports
    const rules = stageSizeRules();
    expect(html).toContain("<style>");
    expect(rules.indexOf(STAGE_SIZE_FALLBACK_CSS)).toBeGreaterThan(-1);
    expect(rules.indexOf("@supports (width: 1cqw)")).toBeGreaterThan(rules.indexOf(STAGE_SIZE_FALLBACK_CSS));
    expect(rules.slice(rules.indexOf("@supports"))).toContain(STAGE_SIZE_CSS);
    expect(rules.slice(0, rules.indexOf("@supports"))).not.toMatch(/cq[wh]/);
  });

  it("L-2: opens on Moonlit's picture B (the etalon picture's full-moon light), with the three picture layers, no gradient", () => {
    const html = stage();
    expect(html).toContain('data-place="stage"');
    expect(html).toContain('data-bg="B"');
    expect(html).toMatch(/data-bg-layer="B" data-on="true"/);
    expect(html).toMatch(/data-bg-layer="A" data-on="false"/);
    expect(html).toMatch(/data-bg-layer="C" data-on="false"/);
    expect(html).toMatch(/<img src="\/assets\/equilibrium\/stage\/stage-b-land-1600\.webp"/);
    expect(html).not.toMatch(/radial-gradient/);
  });

  it("has the full-screen button, and no second «Equilibrium →» link: the door is the clock's own pill under the dial (#652)", () => {
    const html = stage();
    expect(html).toContain("Full screen");
    expect(html).not.toContain("clock-stage__control--link");
    expect(html).not.toContain("Equilibrium →"); // the real clock draws the door; the probe here draws none
  });

  it("old iPad safety (#652): the stage always has a height and a size; container units, dvh and :has() are only progressive", () => {
    const css = readFileSync(new URL("../ClockStagePage.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const base = /\.clock-stage \{[^}]*\}/s.exec(css)![0];
    expect(base).toMatch(/height: calc\(var\(--stage-vh, 100vh\) - var\(--stage-top, 0px\)\)/);
    expect(base).not.toMatch(/dvh|container-type/);
    expect(css).toMatch(/@supports \(height: 100dvh\) \{[^}]*\.clock-stage \{[^}]*height: calc\(100dvh/s);
    expect(css).toMatch(/@supports \(width: 1cqw\) \{[^}]*\.clock-stage \{ container-type: size; \}/s);
    expect(css).not.toMatch(/:has\(/);
    expect(css).not.toMatch(/(^|[^-\w])inset:/m);
    // the fallback size has no container units and needs only vw / vh / px
    expect(STAGE_SIZE_FALLBACK_CSS).not.toMatch(/cq[wh]|dvh|svh|lvh/);
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-reserve");
  });

  it("the pictures cross-fade in 400 ms, and not with reduced motion", () => {
    const css = readFileSync(new URL("../../components/game/ClockBackdrop.css", import.meta.url), "utf8");
    expect(css).toMatch(/\.clock-backdrop__bg \{[^}]*transition: opacity 400ms/s);
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{[^}]*transition: none/s);
  });
});
