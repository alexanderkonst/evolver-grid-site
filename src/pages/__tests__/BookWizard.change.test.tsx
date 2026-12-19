// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import BookWizard from "../book/BookWizard";

/** The propose path end to end in the page: form -> plan -> Approve link. Nothing is fetched, written or sent. */
const open = (url: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <BookWizard />
      </MemoryRouter>
    </HelmetProvider>,
  );

const type = (testId: string, value: string) => fireEvent.change(screen.getByTestId(testId), { target: { value } });

afterEach(cleanup);

describe("BookWizard: Change this -> plan -> Approve", () => {
  it("asks for the missing fields and shows no plan", () => {
    open("/book/wizard?n=card:B01&change=1");
    fireEvent.click(screen.getByTestId("wizard-show-plan"));
    expect(screen.getByTestId("wizard-error").textContent).toMatch(/why is required/);
    expect(screen.queryByTestId("wizard-plan")).toBeNull();
  });

  it("L4: a new title for B01 lists B01.es and B01.ru as stale and opens a prefilled issue for @claude", async () => {
    open("/book/wizard?n=card:B01&change=1");
    type("wizard-to", "Excitement is the compass of your path");
    type("wizard-ask", "Shorter title for B01");
    type("wizard-why", "It reads better");
    fireEvent.click(screen.getByTestId("wizard-show-plan"));
    await waitFor(() => expect(screen.getByTestId("wizard-plan")).toBeTruthy());
    expect(screen.getByTestId("wizard-plan-rerender").textContent).toContain("B01");
    const languages = screen.getByTestId("wizard-plan-languages").textContent ?? "";
    expect(languages).toContain("B01.es is now STALE");
    expect(languages).toContain("B01.ru is now STALE");
    expect(languages).toContain("translate the new wording of B01 into es");
    expect(screen.getByTestId("wizard-plan-versions").textContent).toMatch(/Book v\d+\.\d+(\.\d+)? -> v\d+\.\d+; B01 approved v3\.5 -> approved v3\.5\.1/);
    expect(screen.getByTestId("wizard-yaml").textContent).toContain('kind: edit-title');
    const href = (screen.getByTestId("wizard-approve") as HTMLAnchorElement).href;
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://github.com/alexanderkonst/evolver-grid-site/issues/new");
    expect(url.searchParams.get("body")).toMatch(/^@claude /);
    expect(url.searchParams.get("body")).toContain("book/changes/");
  });

  it("writing the Spanish title in the same request makes B01.es rendered, not stale", async () => {
    open("/book/wizard?n=card:B01&change=1");
    type("wizard-to", "Excitement is the compass of your path");
    fireEvent.change(screen.getByLabelText(/B01\.es \(es\), optional/), { target: { value: "La emoción es la brújula" } });
    type("wizard-ask", "Shorter title for B01, with Spanish");
    type("wizard-why", "Same thought");
    fireEvent.click(screen.getByTestId("wizard-show-plan"));
    await waitFor(() => expect(screen.getByTestId("wizard-plan")).toBeTruthy());
    const languages = screen.getByTestId("wizard-plan-languages").textContent ?? "";
    expect(languages).toContain("B01.es: this request writes its wording");
    expect(languages).not.toContain("B01.es is now STALE");
    expect(languages).toContain("B01.ru is now STALE");
    expect(screen.getByTestId("wizard-yaml").textContent).toContain('card: "B01.es"');
  });

  it("a blocked plan has no Approve link", async () => {
    open("/book/wizard?n=card:B01&change=1");
    type("wizard-to", "Excitement is the compass of your professional path");
    type("wizard-ask", "No change at all");
    type("wizard-why", "Test");
    fireEvent.click(screen.getByTestId("wizard-show-plan"));
    await waitFor(() => expect(screen.getByTestId("wizard-plan")).toBeTruthy());
    expect(screen.getByTestId("wizard-plan-blocked").textContent).toMatch(/no change: B01 title already reads/);
    expect(screen.queryByTestId("wizard-approve")).toBeNull();
  });
});
