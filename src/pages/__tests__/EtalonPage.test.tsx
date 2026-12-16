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

import EtalonPage from "../EtalonPage";

const render = () =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={["/etalon"]}>
      <EtalonPage />
    </MemoryRouter>,
  );

// Issue #699 (Sasha, approved 2026-12-15 18:19 CST): every one of the six doors carries one quiet
// «Other doors» block. The page's own copy and links are asserted below on the page WITHOUT that
// block, unchanged; the block itself is asserted in its own test.
const QUIET_LINKS = /<nav class="other-doors"[\s\S]*?<\/nav>/;
const withoutQuietLinks = (html: string) => html.replace(QUIET_LINKS, "");

// renderToStaticMarkup escapes apostrophes; compare on decoded text.
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

describe("/etalon page", () => {
  const fullHtml = render();
  const html = withoutQuietLinks(fullHtml);
  const plain = text(html);

  it("sets the document title and a meta description from the thesis line", () => {
    expect(seo.props?.title).toBe("Meta-Etalon — Infrastructure of the Golden Age");
    expect(seo.props?.description).toBe(
      "Entrepreneurship becomes radically simpler when you build directly from your own signal of uniqueness.",
    );
    expect(seo.props?.path).toBe("/etalon");
  });

  it("has the hero copy and the hero image", () => {
    expect(html).toContain("<h1>Meta-Etalon</h1>");
    expect(html).toContain(
      '<p class="et-tagline">Kernel Module for the Golden Age Infrastructure</p>',
    );
    expect(html.indexOf("</h1>")).toBeLessThan(html.indexOf("Kernel Module for the Golden Age Infrastructure"));
    expect(html.indexOf("Kernel Module for the Golden Age Infrastructure")).toBeLessThan(
      html.indexOf("Infrastructure of the Golden Age</p>"),
    );
    expect(plain).toContain("Infrastructure of the Golden Age");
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
    expect(plain).not.toMatch(/theory of everything/i);
    expect(plain).not.toMatch(/phase-shift/i);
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

  it("has two 'Play now' buttons to / and no other links, and never says competitor", () => {
    const links = [...html.matchAll(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/g)];
    expect(links.map((m) => [m[1], m[2]])).toEqual([
      ["/", "Play now"],
      ["/", "Play now"],
    ]);
    expect(plain).toContain("Find your signal today.");
    expect(plain).not.toMatch(/competitor/i);
    expect(plain).not.toMatch(/formulat/i);
  });

  it("carries the quiet links to the other five doors, after the steps and not itself (issue #699)", () => {
    const nav = fullHtml.match(QUIET_LINKS)?.[0] ?? "";
    const hrefs = [...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs.sort()).toEqual(["/", "/ai-os", "/collective", "/products", "/theory"].sort());
    expect(fullHtml.indexOf('class="other-doors"')).toBeGreaterThan(fullHtml.indexOf("January 2027 launch"));
    expect(fullHtml.indexOf('class="other-doors"')).toBeGreaterThan(fullHtml.indexOf("</h1>"));
  });
});
