import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import EtalonPage from "../EtalonPage";

const html = () =>
  renderToStaticMarkup(
    <HelmetProvider>
      <MemoryRouter>
        <EtalonPage />
      </MemoryRouter>
    </HelmetProvider>,
  );

// Entities in static markup (apostrophes) are decoded before comparing text.
const text = () =>
  html()
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

describe("/etalon page (issue #663)", () => {
  it("renders title, subtitle, byline, lead and two Play now buttons to home", () => {
    const h = html();
    const t = text();
    expect(h).toContain("<h1>The Etalon System</h1>");
    expect(t).toContain("Infrastructure of the Golden Age");
    expect(t).toContain("Aleksandr Konstantinov");
    expect(t).toContain(
      "Entrepreneurship becomes radically simpler when you build directly from your own signal of uniqueness.",
    );
    const buttons = h.match(/<a class="et-btn" href="\/">Play now<\/a>/g) ?? [];
    expect(buttons).toHaveLength(2);
    expect(t).toContain("Find your signal today.");
  });

  it("has no Traction section and no numbers about people (Sasha, 2026-12-06 14:29 MST)", () => {
    const t = text();
    expect(t).not.toMatch(/traction/i);
    expect(t).not.toContain("Many dozens");
    expect(t).not.toContain("entrepreneurs tested on");
    expect(t).not.toContain("pulled Excalibur");
    expect(t).not.toContain("in process now");
  });

  it("shows seven numbered steps, 01 to 07", () => {
    const h = html();
    for (const n of ["01", "02", "03", "04", "05", "06", "07"]) {
      expect(h).toContain(`class="et-step-n" aria-hidden="true">${n}<`);
    }
    expect(h.match(/class="et-step-n"/g)).toHaveLength(7);
  });

  it("step 07 'Built on' is exactly three items, in order", () => {
    const h = html();
    const list = h.match(/<ul class="et-built"[^>]*>(.*?)<\/ul>/s)?.[1] ?? "";
    const items = [...list.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]);
    expect(items).toEqual([
      "A constellation of evolutionary holonic theories: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others",
      "A whole suite of transformational products, tested and sold",
      "And more",
    ]);
    const t = text();
    expect(t).not.toContain("theory of everything");
    expect(t).not.toContain("phase-shift technologies");
    expect(t).toContain("hyper-personalized AI activated through evolutionary self-awareness");
    expect(t).toContain("Today: Playable, roughly v0.8");
    expect(t).toContain("Next: v1.0 beta likely in January");
  });

  it("carries both status markers and the 10% tag", () => {
    const h = html();
    expect(h).toContain('et-marker-solid">Tested and working up to here.<');
    expect(h).toContain('et-marker-outlined">Next stage: no one has reached it yet<');
    expect(h).toContain('class="et-tag">10% revenue share<');
    expect(h).toContain('class="et-tag">January 2027 launch<');
  });

  it("never calls anyone a competitor", () => {
    expect(text()).not.toMatch(/competitor/i);
  });
});
