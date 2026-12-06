import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import EtalonPage from "../EtalonPage";

// Issue #663: public static page at /etalon. Copy is verbatim from the issue.

const render = () => {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <MemoryRouter initialEntries={["/etalon"]}>
        <EtalonPage />
      </MemoryRouter>
    </HelmetProvider>,
  );
  return { html, context };
};

const decode = (s: string) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const text = (html: string) => decode(html.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));

describe("EtalonPage (/etalon)", () => {
  it("sets the document title and a meta description from the thesis line", () => {
    const { context } = render();
    const title = decode(context.helmet!.title.toString());
    expect(title).toContain("The Etalon System — Infrastructure of the Golden Age");
    const meta = decode(context.helmet!.meta.toString());
    expect(meta).toContain(
      'name="description" content="Entrepreneurship radically simplifies when you build directly from your signal of uniqueness."',
    );
  });

  it("renders the hero with the title, subtitle, byline, lead and the committed hero image", () => {
    const { html } = render();
    expect(html).toContain("<h1>The Etalon System</h1>");
    const t = text(html);
    expect(t).toContain("Infrastructure of the Golden Age");
    expect(t).toContain("Aleksandr Konstantinov");
    expect(t).toContain(
      "Entrepreneurship becomes radically simpler when you build directly from your own signal of uniqueness.",
    );
    expect(html).toContain('src="/etalon/etalon-hero.webp"');
  });

  it("renders the three traction figures", () => {
    const t = text(render().html);
    expect(t).toContain("Many dozens entrepreneurs tested on");
    expect(t).toContain("7 pulled Excalibur from the stone (saw their unique business)");
    expect(t).toContain("7 in process now");
  });

  it("renders all seven steps in order with their verbatim copy", () => {
    const t = text(render().html);
    const markers = [
      "Seven steps From your signal of uniqueness to a working business",
      "01 The thesis Entrepreneurship radically simplifies when you build directly from your signal of uniqueness.",
      "02 The signal can be formulated, and it pays to It is possible, and extremely useful, to put this signal into words.",
      "like a waterfall. It reveals where their energy naturally flows, and every part of the business becomes a fractal of their uniqueness.",
      "03 The uniqueness scanner A technology built for exactly this. It formulates the signal in minutes.",
      "04 One laser focus in ~3 hours With Aleksandr's facilitation, and an AI trained on examples of such businesses and a sequential playbook",
      "comes together into one laser focus in about 3 hours of work.",
      "05 Commercial readiness in 1 month The playbook continues, grounding the business into commercial readiness and an early product-market-fit signal within 1 month. First sales are guaranteed.",
      "Tested and working up to here.",
      "06 The Founders Collective 10% revenue share A simple, self-organizing, decentralized collective of collaborating sovereign founders. 10% revenue share to the collective, as a ladder, based on current financial results. Leave anytime, your IP is yours.",
      "Next stage: no one has reached it yet",
      "07 January 2027 January 2027 launch A game / digital village / online training center / social network / market / matchmaker / hyper-personalized AI activated through evolutionary self-awareness.",
      "Built on:",
      "A mathematical and physical formalization of a theory of everything",
      "A constellation of evolutionary holonic theories: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others",
      "A whole suite of transformational products, tested and sold",
      "A library of phase-shift technologies, now close to 200",
      "And more",
      "Today: Playable, roughly v0.8",
      "Next: v1.0 beta likely in January",
      "Find your signal today.",
    ];
    let from = 0;
    for (const m of markers) {
      const at = t.indexOf(m, from);
      expect(at, `missing or out of order: ${m}`).toBeGreaterThanOrEqual(from);
      from = at;
    }
  });

  it("marks step 05 as solid (tested) and step 06 as outlined (not yet reached)", () => {
    const { html } = render();
    expect(html).toMatch(/et-status-solid[^>]*>Tested and working up to here\./);
    expect(html).toMatch(/et-status-outlined[^>]*>Next stage: no one has reached it yet/);
  });

  it("has two Play now links, both to the site home, and no other outbound links", () => {
    const { html } = render();
    const links = [...html.matchAll(/<a [^>]*href="([^"]*)"[^>]*>([^<]*)</g)];
    expect(links.map((l) => [l[1], l[2]])).toEqual([
      ["/", "Play now"],
      ["/", "Play now"],
    ]);
  });

  it("never uses the word competitor", () => {
    expect(text(render().html).toLowerCase()).not.toContain("competitor");
  });
});
