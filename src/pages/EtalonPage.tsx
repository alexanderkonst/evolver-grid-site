import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import "./EtalonPage.css";

/**
 * EtalonPage: public static page for The Etalon System.
 *
 * Route: /etalon (public, no auth, no DB, no AI calls, no game shell: marketing pages
 * fall through to "no shell" in lib/shellRoutes.ts). English only, by request.
 *
 * Copy: issue #663 verbatim, as amended by Sasha's comment of 2026-12-06 14:29 MST
 * (no Traction section, no numbers about people; step 07 "Built on" has three items).
 * Do not add claims, numbers or testimonials here that are not in that issue.
 *
 * Template: the issue names "hark-brief", which does not exist in docs/templates/.
 * Built on the CollectiveLanding register (same Moonlight type and buttons).
 */

const TITLE = "The Etalon System — Infrastructure of the Golden Age";
const THESIS =
  "Entrepreneurship radically simplifies when you build directly from your signal of uniqueness.";
const HERO_IMAGE = "/etalon/etalon-hero.webp";
const PLAY_PATH = "/";

type Marker = { kind: "solid" | "outlined"; text: string };

type Step = {
  n: string;
  title: string;
  tag?: string;
  body: string;
  marker?: Marker;
};

const STEPS: Step[] = [
  {
    n: "01",
    title: "The thesis",
    body: THESIS,
  },
  {
    n: "02",
    title: "The signal can be formulated, and it pays to",
    body:
      "It is possible, and extremely useful, to put this signal into words. The more precise the formulation, the more the business pours out of the person's unique signal like a waterfall. It reveals where their energy naturally flows, and every part of the business becomes a fractal of their uniqueness.",
  },
  {
    n: "03",
    title: "The uniqueness scanner",
    body: "A technology built for exactly this. It formulates the signal in minutes.",
  },
  {
    n: "04",
    title: "One laser focus in ~3 hours",
    body:
      "With Aleksandr's facilitation, and an AI trained on examples of such businesses and a sequential playbook, the business strategy for one founder or a group comes together into one laser focus in about 3 hours of work.",
  },
  {
    n: "05",
    title: "Commercial readiness in 1 month",
    body:
      "The playbook continues, grounding the business into commercial readiness and an early product-market-fit signal within 1 month. First sales are guaranteed.",
    marker: { kind: "solid", text: "Tested and working up to here." },
  },
  {
    n: "06",
    title: "The Founders Collective",
    tag: "10% revenue share",
    body:
      "A simple, self-organizing, decentralized collective of collaborating sovereign founders. 10% revenue share to the collective, as a ladder, based on current financial results. Leave anytime, your IP is yours.",
    marker: { kind: "outlined", text: "Next stage: no one has reached it yet" },
  },
];

const BUILT_ON = [
  "A constellation of evolutionary holonic theories: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others",
  "A whole suite of transformational products, tested and sold",
  "And more",
];

export default function EtalonPage() {
  return (
    <main className="et">
      <SEO title={TITLE} description={THESIS} path="/etalon" />

      {/* Hero */}
      <header className="et-hero">
        <div className="et-hero-media">
          <img
            src={HERO_IMAGE}
            width={1376}
            height={768}
            alt="A sword standing in a mossy stone on a hilltop at dawn, mountains and mist behind it"
            fetchPriority="high"
          />
          <div className="et-hero-text">
            <h1>The Etalon System</h1>
            <p className="et-subtitle">Infrastructure of the Golden Age</p>
            <p className="et-byline">Aleksandr Konstantinov</p>
          </div>
        </div>
        <div className="et-wrap et-hero-foot">
          <p className="et-lead">
            Entrepreneurship becomes radically simpler when you build directly from your own signal of
            uniqueness.
          </p>
          <Link className="et-btn" to={PLAY_PATH}>
            Play now
          </Link>
        </div>
      </header>

      {/* Seven steps */}
      <section className="et-sec" aria-labelledby="et-steps">
        <div className="et-wrap et-narrow">
          <h2 id="et-steps">Seven steps</h2>
          <p className="et-sub">From your signal of uniqueness to a working business</p>

          <ol className="et-steps">
            {STEPS.map((s) => (
              <li key={s.n} className="et-step">
                <span className="et-step-n" aria-hidden="true">
                  {s.n}
                </span>
                <div className="et-step-main">
                  <h3>
                    {s.title}
                    {s.tag && <span className="et-tag">{s.tag}</span>}
                  </h3>
                  <p>{s.body}</p>
                  {s.marker && (
                    <p className={`et-marker et-marker-${s.marker.kind}`}>{s.marker.text}</p>
                  )}
                </div>
              </li>
            ))}

            <li className="et-step" data-testid="et-step-07">
              <span className="et-step-n" aria-hidden="true">
                07
              </span>
              <div className="et-step-main">
                <h3>
                  January 2027<span className="et-tag">January 2027 launch</span>
                </h3>
                <p>
                  A game / digital village / online training center / social network / market /
                  matchmaker / hyper-personalized AI activated through evolutionary self-awareness.
                </p>
                <p className="et-built-label">Built on:</p>
                <ul className="et-built" data-testid="et-built-on">
                  {BUILT_ON.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="et-status">
                  <b>Today:</b> Playable, roughly v0.8
                </p>
                <p className="et-status">
                  <b>Next:</b> v1.0 beta likely in January
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="et-sec et-close">
        <div className="et-wrap">
          <p className="et-close-line">Find your signal today.</p>
          <Link className="et-btn" to={PLAY_PATH}>
            Play now
          </Link>
        </div>
      </section>
    </main>
  );
}
