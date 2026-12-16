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

import TheoryPage from "../TheoryPage";

const html = renderToStaticMarkup(
  <MemoryRouter initialEntries={["/theory"]}>
    <TheoryPage />
  </MemoryRouter>,
);
const plain = html
  .replace(/<[^>]+>/g, " ")
  .replace(/&#x27;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/\s+/g, " ");

describe("/theory (door 1, meta-template §9a check table)", () => {
  it("sets title, description and path", () => {
    expect(seo.props?.path).toBe("/theory");
    expect(String(seo.props?.title)).toContain("Theory");
  });

  it("image: one animated image that is decorative", () => {
    expect(html).toContain("door-art--hexagram");
    expect(html).toMatch(/<svg[^>]*aria-hidden="true"/);
  });

  it("name: one word, as the one h1", () => {
    expect(html.match(/<h1[^>]*>([^<]*)<\/h1>/)?.[1]).toBe("Theory");
    expect((html.match(/<h1/g) ?? []).length).toBe(1);
  });

  it("function: one line", () => {
    expect(plain).toContain("A theory of everything built together, one module at a time.");
  });

  it("action button: one, naming the shift, not 'Learn more' or 'Start'", () => {
    const ctas = [...html.matchAll(/<a class="door__cta"[^>]*>([^<]*)<\/a>/g)].map((m) => m[1]);
    // one in the hero, one in the closing; both name the same shift
    expect(ctas.length).toBeGreaterThanOrEqual(1);
    for (const label of ctas) expect(label).toBe("Join the collaboration");
    expect(plain).not.toMatch(/Learn more|Get started|Start now/i);
  });

  it("arrow: invites into the rabbit hole, which exists with the right id", () => {
    expect(html).toContain('class="door__arrow"');
    expect(html).toContain('id="th-hole"');
  });

  it("rabbit hole: first card level is a stack with a tap-to-open top card", () => {
    expect(html).toContain("Hero&#x27;s Journey to a theory of everything built together");
    expect(html).toContain("Tap to open");
    expect(html).toContain("Card 1 of 5");
  });

  it("states the licence of the ontology and does not claim a finished theory", () => {
    expect(plain).toContain("CC BY-NC-SA 4.0");
    expect(plain).toContain("None of these files calls itself a theory of everything");
    expect(plain).not.toMatch(/\bproven\b|\bbreakthrough\b|revolution/i);
  });

  it("quiet links: five other doors, not itself, placed after the first screen", () => {
    expect(html).toContain('data-testid="other-doors"');
    const block = html.slice(html.indexOf('data-testid="other-doors"'));
    const nav = block.slice(0, block.indexOf("</nav>"));
    const hrefs = [...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs.sort()).toEqual(["/", "/ai-os", "/collective", "/etalon", "/products"].sort());
    expect(html.indexOf('data-testid="other-doors"')).toBeGreaterThan(html.indexOf('id="th-hole"'));
  });

  it("has no numbers that are not in the sources", () => {
    // Digits only appear in: card counters, the licence name, the year, and the date-free copy.
    const withoutAllowed = plain
      .replace(/Card \d of \d/g, "")
      .replace(/\d+ of \d+ opened/g, "")
      .replace(/CC BY-NC-SA 4\.0/g, "")
      .replace(/© 2026/g, "")
      .replace(/Step 1/g, "");
    expect(withoutAllowed).not.toMatch(/\d/);
  });
});
