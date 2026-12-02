import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import BookWizard from "../BookWizard";

// React's server renderer puts `<!-- -->` between adjacent text nodes; drop them so a phrase reads as one string.
const stripMarks = (html: string) => html.replace(/<!-- -->/g, "");
const render = (url: string) =>
  stripMarks(
    renderToString(
      <HelmetProvider>
        <MemoryRouter initialEntries={[url]}>
          <BookWizard />
        </MemoryRouter>
      </HelmetProvider>,
    ),
  );

describe("/book/wizard is a read-only reader of the Book's holon tree (W3)", () => {
  it("opens at the Book: its claim, its chapters and the Book version", () => {
    const html = render("/book/wizard");
    expect(html).toContain("The book is the game journey in pictures");
    expect(html).toContain("Activate Your Dormant Potential");
    expect(html).toMatch(/Book v\d+\.\d+/);
    expect(html).toContain("/book/wizard?at=3"); // a chapter is one step down; its sections are the next
  });

  it("opens a section with its claim, relations and cards, and a card with its image and the way back up", () => {
    const section = render("/book/wizard?at=3.4");
    expect(section).toContain("Change the uniqueness, and everything downstream changes automatically");
    expect(section).toContain("supports →");
    expect(section).toContain("/infographics/book/fmf/fmf-01.png");
    const card = render(`/book/wizard?at=${encodeURIComponent("card:B03")}`);
    expect(card).toContain("You are a river, not a battery");
    expect(card).toContain("/infographics/book/adp/B03.png");
    expect(card).toContain("approved");
    expect(card).toContain("/book/wizard?at=1"); // the breadcrumb leads back up to chapter 1
  });

  it("an unknown node falls back to the Book, and the page has no write path: no form, no input, no Change button", () => {
    const html = render("/book/wizard?at=nope");
    expect(html).toContain("is not in the Book");
    expect(html).not.toMatch(/<(form|input|textarea)\b/i);
    expect(html).not.toMatch(/change this/i);
  });
});
