import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

const seo = vi.hoisted(() => ({ props: null as null | Record<string, unknown> }));
vi.mock("@/components/SEO", () => ({
  default: (props: Record<string, unknown>) => {
    seo.props = props;
    return null;
  },
}));

import "@/i18n/config";
import en from "@/locales/en/common.json";
import EtalonPage from "../EtalonPage";

const render = () =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={["/etalon"]}>
      <EtalonPage />
    </MemoryRouter>,
  );

// renderToStaticMarkup escapes apostrophes; compare on decoded text.
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

describe("/etalon page", () => {
  const html = render();
  const plain = text(html);

  // Issue #714 (Sasha 2026-12-18 22:16 MST, «поставим просто ЭТАЛОН, не нужно писать мета-мета и так далее»):
  // the title is just ETALON, in the tab and on the page; the hero line etalonHero.fn is the description.
  it("sets the document title to ETALON and the description from the hero line", () => {
    expect(seo.props?.title).toBe("ETALON");
    expect(seo.props?.description).toBe(en.etalonHero.fn);
    expect(seo.props?.path).toBe("/etalon");
  });

  it("has the hero copy and the hero image", () => {
    expect(html).toContain('<h1 class="et-hero-title">ETALON</h1>');
    expect(html).not.toContain("et-tagline");
    expect(plain).not.toContain("Infrastructure of the Golden Age");
    expect(plain).not.toContain("Meta-Meta");
    // No author signature (Sasha, 16:01 MST); step 04 reads "With facilitation" (16:04 MST).
    expect(plain).not.toContain("Konstantinov");
    expect(plain).not.toContain("Aleksandr");
    expect(plain).toContain("With facilitation, and an AI trained on examples of such businesses");
    expect(html).not.toContain("et-byline");
    expect(html).toContain('src="/etalon/etalon-hero.webp"');
  });

  it("has no Traction section and no numbers about people (Sasha, 14:29 MST)", () => {
    expect(plain).not.toMatch(/Many dozens/i);
    expect(plain).not.toMatch(/entrepreneurs tested/i);
    expect(plain).not.toMatch(/Excalibur/i);
    expect(plain).not.toMatch(/stone/i);
    expect(plain).not.toMatch(/in process now/i);
  });

  it("uses the new line under 'Seven steps' (Sasha, 14:36 MST) and not the old one", () => {
    expect(plain).toContain("Seven steps");
    expect(plain).toContain(
      "From your unique signal and your business to a network of sovereign entrepreneurs playing a browser AI game of self-evolution.",
    );
    expect(plain).not.toContain("From your signal of uniqueness to a working business");
  });

  it("renders the seven steps in order", () => {
    const titles = [
      "01", "The thesis",
      "02", "The signal can be articulated, and it pays to",
      "03", "The uniqueness scanner",
      "04", "One laser focus in ~3 hours",
      "05", "Commercial readiness in 1 month",
      "06", "The Founders Collective",
      "07", "January 2027",
    ];
    let at = plain.indexOf("Seven steps");
    for (const t of titles) {
      const next = plain.indexOf(t, at);
      expect(next, t).toBeGreaterThan(-1);
      at = next;
    }
    expect((html.match(/class="et-step"/g) ?? []).length).toBe(7);
  });

  it("step 07 'Built on' has exactly the three approved items", () => {
    const list = html.match(/<ul class="et-built">(.*?)<\/ul>/s)?.[1] ?? "";
    const items = [...list.matchAll(/<li>(.*?)<\/li>/g)].map((m) => text(m[1]).trim());
    expect(items).toEqual([
      "A constellation of evolutionary holonic theories: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others",
      "A whole suite of transformational products, tested and sold",
      "And more",
    ]);
    // Scoped to the seven steps: since #714 the six facet tiles above them name «Theory of Everything».
    const steps = text(html.match(/<ol class="et-steps">(.*?)<\/ol>/s)?.[1] ?? "");
    expect(steps).not.toMatch(/theory of everything/i);
    expect(steps).not.toMatch(/phase-shift/i);
    expect(plain).toContain(
      "A game / digital village / online training center / social network / market / matchmaker / hyper-personalized AI activated through evolutionary self-awareness.",
    );
    expect(plain).toContain("Today: Playable, roughly v0.8");
    expect(plain).toContain("Next: v1.0 beta likely in January");
  });

  it("has the solid marker on step 05, the outlined marker on step 06, and the tags", () => {
    expect(html).toMatch(/et-marker et-marker-solid">Tested and working up to here\.</);
    expect(html).toMatch(/et-marker et-marker-outlined">Next stage: no one has reached it yet</);
    expect(plain).toContain("10% revenue share");
    expect(plain).toContain("January 2027 launch");
  });

  // Since #714 the facets, waves, ways in and Lead sit above; their links are tested in
  // src/pages/etalon/__tests__/etalon714.test.tsx. The original sections keep exactly these doors.
  it("has two doors twice (Play now, Bring your module; launch plan L5, Sasha 2026-12-17) and no other links in the original sections, and never says competitor", () => {
    const original = html.slice(html.indexOf('class="et-sec et-lead"'));
    const links = [...original.matchAll(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/g)];
    expect(links.map((m) => [m[1], m[2]])).toEqual([
      ["/", "Play now"],
      ["/bring-your-module", "Bring your module"],
      ["/", "Play now"],
      ["/bring-your-module", "Bring your module"],
    ]);
    expect(plain).toContain("Find your signal today.");
    expect(plain).not.toMatch(/competitor/i);
    expect(plain).not.toMatch(/formulat/i);
  });
});
