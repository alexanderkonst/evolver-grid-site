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
  default: (p: { size?: string; tickMs?: number; placement?: string }) => (
    <div className="bio-clock" data-probe data-size={p.size} data-tick={p.tickMs} data-placement={p.placement} />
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
import { STAGE_SIZE_CSS } from "@/lib/clockStage";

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

  it("renders one BiologicClock at the stage size, ticking once a minute", () => {
    const html = stage();
    expect(html.match(/data-probe/g)).toHaveLength(1);
    expect(html).toContain('data-tick="60000"');
    expect(html).toContain(`data-size="${STAGE_SIZE_CSS.replace(/&/g, "&amp;")}"`);
  });

  it("opens on background B, with all three layers present", () => {
    const html = stage();
    expect(html).toContain('data-bg="B"');
    expect(html).toMatch(/data-bg-layer="B" data-on="true"/);
    expect(html).toMatch(/data-bg-layer="A" data-on="false"/);
    expect(html).toMatch(/data-bg-layer="C" data-on="false"/);
  });

  it("carries the «Equilibrium →» link to the product page and the full-screen button", () => {
    const html = stage();
    expect(html).toContain('href="/build/equilibrium"');
    expect(html).toContain("Equilibrium →");
    expect(html).toContain("Full screen");
  });

  it("cross-fades in 400 ms, and not with reduced motion", () => {
    const css = readFileSync(new URL("../ClockStagePage.css", import.meta.url), "utf8");
    expect(css).toMatch(/\.clock-stage__bg \{[^}]*transition: opacity 400ms/s);
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{[^}]*transition: none/s);
  });
});
