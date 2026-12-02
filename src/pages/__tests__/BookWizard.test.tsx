import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import BookWizard from "../book/BookWizard";

const render = (url: string) =>
  renderToString(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <BookWizard />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("BookWizard (navigate)", () => {
  it("opens at the Book with its claim and the chapters", () => {
    const html = render("/book/wizard");
    expect(html).toContain("The book is the game journey in pictures.");
    expect(html).toContain('data-testid="wizard-child-ch:1"');
  });

  it("walks down to a card and shows its version", () => {
    const html = render("/book/wizard?n=card:A01");
    expect(html).toContain("Growth is waking what is already inside you");
    expect(html).toContain("draft v4");
  });

  it("falls back to the Book for an unknown node", () => {
    expect(render("/book/wizard?n=nope")).toContain('data-testid="wizard-child-ch:1"');
  });

  it("has no form, input or button until Change this is chosen: reading writes nothing", () => {
    const html = render("/book/wizard?n=ch:3.2");
    expect(html).not.toMatch(/<(form|input|textarea|button|select)\b/);
    expect(html).toContain('data-testid="wizard-change-this"');
    expect(html).toContain("?n=ch%3A3.2&amp;change=1");
  });
});

describe("BookWizard (propose path)", () => {
  it("offers the card's changes and its languages on a card with variants", () => {
    const html = render("/book/wizard?n=card:B01&change=1");
    expect(html).toContain('data-testid="wizard-form"');
    expect(html).toContain("Reword the title");
    expect(html).toContain("Reword the caption");
    expect(html).toContain("Move the card to another place");
    expect(html).toContain("B01.es, B01.ru");
    expect(html).not.toContain('data-testid="wizard-change-this"');
  });

  it("offers a claim change on a chapter, and no card changes", () => {
    const html = render("/book/wizard?n=ch:1&change=1");
    expect(html).toContain("Reword the claim");
    expect(html).not.toContain("Reword the title");
    expect(html).not.toContain('data-testid="wizard-variants"');
  });

  it("shows no plan and no Approve link before the form is submitted", () => {
    const html = render("/book/wizard?n=book&change=1");
    expect(html).not.toContain('data-testid="wizard-plan"');
    expect(html).not.toContain('data-testid="wizard-approve"');
  });
});
