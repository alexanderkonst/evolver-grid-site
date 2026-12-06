import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import "./EtalonPage.css";

/**
 * EtalonPage: public, static page for The Etalon System.
 *
 * Route: /etalon (public, no auth, no DB, no AI calls, no game shell: marketing
 * pages fall through to "no shell" in lib/shellRoutes.ts).
 *
 * Copy: verbatim from issue #663 (Sasha, 2026-12-06 14:21 MST). English only,
 * hard-coded on purpose (the issue asks for English only and a static page).
 * Do not add claims, numbers or testimonials that are not in that issue.
 *
 * Hero image: public/etalon/etalon-hero.webp (1376x768). The title sits over its
 * darker lower-left area; the sword stays visible on the right.
 */

const PLAY_HREF = "/";

const TITLE = "The Etalon System — Infrastructure of the Golden Age";
const THESIS = "Entrepreneurship radically simplifies when you build directly from your signal of uniqueness.";

type Figure = { value: string; label: string };
const FIGURES: Figure[] = [
  { value: "Many dozens", label: "entrepreneurs tested on" },
  { value: "7", label: "pulled Excalibur from the stone (saw their unique business)" },
  { value: "7", label: "in process now" },
];

type Step = {
  n: string;
  title: string;
  body?: string;
  tag?: string;
  status?: { kind: "solid" | "outlined"; text: string };
};

const STEPS_BEFORE_LAUNCH: Step[] = [
  { n: "01", title: "The thesis", body: THESIS },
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
    status: { kind: "solid", text: "Tested and working up to here." },
  },
  {
    n: "06",
    title: "The Founders Collective",
    tag: "10% revenue share",
    body:
      "A simple, self-organizing, decentralized collective of collaborating sovereign founders. 10% revenue share to the collective, as a ladder, based on current financial results. Leave anytime, your IP is yours.",
    status: { kind: "outlined", text: "Next stage: no one has reached it yet" },
  },
];

const BUILT_ON: string[] = [
  "A mathematical and physical formalization of a theory of everything",
  "A constellation of evolutionary holonic theories: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others",
  "A whole suite of transformational products, tested and sold",
  "A library of phase-shift technologies, now close to 200",
  "And more",
];

function StepItem({ step, children }: { step: Step; children?: React.ReactNode }) {
  return (
    <li className="et-step">
      <span className="et-step-n" aria-hidden="true">{step.n}</span>
      <div className="et-step-main">
        <h3>
          <span>{step.title}</span>
          {step.tag && <span className="et-tag">{step.tag}</span>}
        </h3>
        {step.body && <p className="et-body">{step.body}</p>}
        {children}
        {step.status && (
          <p className={`et-status et-status-${step.status.kind}`}>{step.status.text}</p>
        )}
      </div>
    </li>
  );
}

export default function EtalonPage() {
  return (
    <main className="et">
      <SEO title={TITLE} description={THESIS} path="/etalon" />

      {/* Hero */}
      <section className="et-hero">
        <img
          className="et-hero-img"
          src="/etalon/etalon-hero.webp"
          width={1376}
          height={768}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="et-hero-shade" aria-hidden="true" />
        <div className="et-hero-copy">
          <h1>The Etalon System</h1>
          <p className="et-subtitle">Infrastructure of the Golden Age</p>
          <p className="et-byline">Aleksandr Konstantinov</p>
          <p className="et-lead">
            Entrepreneurship becomes radically simpler when you build directly from your own signal of uniqueness.
          </p>
          <Link className="et-btn" to={PLAY_HREF}>Play now</Link>
        </div>
      </section>

      {/* Traction */}
      <section className="et-sec">
        <div className="et-wrap">
          <ul className="et-figures">
            {FIGURES.map((f) => (
              <li key={f.label}>
                <span className="et-fig-value">{f.value}</span>
                <span className="et-fig-label">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Seven steps */}
      <section className="et-sec" aria-labelledby="et-steps">
        <div className="et-wrap et-narrow">
          <h2 id="et-steps">Seven steps</h2>
          <p className="et-sub">From your signal of uniqueness to a working business</p>
          <ol className="et-steps">
            {STEPS_BEFORE_LAUNCH.map((step) => (
              <StepItem key={step.n} step={step} />
            ))}
            <StepItem
              step={{
                n: "07",
                title: "January 2027",
                tag: "January 2027 launch",
                body:
                  "A game / digital village / online training center / social network / market / matchmaker / hyper-personalized AI activated through evolutionary self-awareness.",
              }}
            >
              <p className="et-built-label">Built on:</p>
              <ul className="et-built">
                {BUILT_ON.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="et-now"><b>Today:</b> Playable, roughly v0.8</p>
              <p className="et-now"><b>Next:</b> v1.0 beta likely in January</p>
            </StepItem>
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="et-sec et-close">
        <div className="et-wrap">
          <p className="et-close-line">Find your signal today.</p>
          <div className="et-cta">
            <Link className="et-btn" to={PLAY_HREF}>Play now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
