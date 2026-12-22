// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * Row 26, judge FAIL round 3 (docs/02-strategy/judge-verdicts.md#row-26), fix 1: the old geometric medallion
 * goes; the gold hand-drawn mark is the only logo. On game screens the mark itself is the way back to the
 * village (named «Back to village», so the control the medallion was is kept); on public pages it leads home.
 */

vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: {} } }));

import BrandLockup from "@/components/BrandLockup";
import SiteLogo from "@/components/SiteLogo";

const at = (path: string, node: React.ReactNode) =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <TooltipProvider>{node}</TooltipProvider>
    </MemoryRouter>,
  );

const links = (html: string) => [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
const imgs = (html: string) => [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);

describe("row 26 · one logo: the gold hand mark, no medallion", () => {
  it("on a game screen the lockup is one link, the mark, back to the village", () => {
    const html = at("/village/academy", <BrandLockup height={40} />);
    expect(html).not.toContain("moon-medallion");
    expect(links(html)).toHaveLength(1);
    expect(links(html)[0]).toContain('href="/village"');
    expect(links(html)[0]).toContain('aria-label="Back to village"');
    expect(imgs(html)).toHaveLength(1);
    expect(imgs(html)[0]).toMatch(/gold-mark-en/);
  });

  it("on a public page the mark leads home", () => {
    const html = at("/privacy", <BrandLockup height={48} />);
    expect(html).not.toContain("moon-medallion");
    expect(links(html)).toHaveLength(1);
    expect(links(html)[0]).toContain('href="/"');
  });

  it("on the village map the mark is the current page", () => {
    const html = at("/village", <BrandLockup height={40} />);
    expect(links(html)[0]).toContain('aria-current="page"');
  });

  it("a shell that owns its own page (/start, /equilibrium, /build/karime) still sends the rail mark to the village", () => {
    for (const path of ["/start", "/equilibrium", "/build/karime"]) {
      const html = at(path, <BrandLockup height={40} toVillage />);
      expect(links(html), path).toHaveLength(1);
      expect(links(html)[0], path).toContain('href="/village"');
      expect(links(html)[0], path).toContain('aria-label="Back to village"');
    }
  });

  it("the shell passes toVillage to its marks (rail, compact rail, phone top bar)", () => {
    for (const path of ["src/components/game/SpacesRail.tsx", "src/components/game/GameShellV2.tsx"]) {
      const code = readFileSync(resolve(process.cwd(), path), "utf8");
      const marks = code.match(/<BrandLockup\b[^>]*>/g) ?? [];
      expect(marks.length, path).toBeGreaterThan(0);
      for (const m of marks) expect(m, path).toMatch(/\btoVillage\b/);
    }
  });

  it("the reception top bar (SiteLogo in the village) shows the gold mark, not the medallion", () => {
    const html = at("/village/reception", <SiteLogo />);
    expect(html).not.toContain("moon-medallion");
    expect(imgs(html)).toHaveLength(1);
    expect(imgs(html)[0]).toMatch(/gold-mark-en/);
  });

  it("the 404 and the investor room (SiteLogo on a public page) show the gold mark only", () => {
    for (const path of ["/no-such-page", "/investor"]) {
      const html = at(path, <SiteLogo />);
      expect(html, path).not.toContain("moon-medallion");
      expect(imgs(html), path).toHaveLength(1);
    }
  });

  it("no logo surface imports the medallion any more", () => {
    for (const path of ["src/components/BrandLockup.tsx", "src/components/SiteLogo.tsx", "src/components/game/SpacesRail.tsx", "src/components/game/GameShellV2.tsx"]) {
      const code = readFileSync(resolve(process.cwd(), path), "utf8");
      expect(code, path).not.toMatch(/import\s+MoonMedallion/);
    }
  });

  it("the home page (title screen) carries the gold mark in its header, top-left across from the language chip", () => {
    const code = readFileSync(resolve(process.cwd(), "src/pages/GameTitle.tsx"), "utf8");
    expect(code).toMatch(/import BrandLockup from "@\/components\/BrandLockup"/);
    expect(code).toMatch(/<BrandLockup\b[^>]*height=\{\d+\}/);
  });
});
