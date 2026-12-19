import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import "./EtalonPage.css";

/**
 * EtalonPage: public static page for Meta-Etalon.
 *
 * Route: /etalon (public, no auth, no DB, no AI calls, no game shell).
 * English only, except the ETALON hero block (etalonHero.* keys, EN/RU/ES, 2026-12-16). Copy is verbatim from issue #663 plus Sasha's overrides of
 * 2026-12-06 (14:29 MST: no Traction section, three-item "Built on" list;
 * 14:36 MST: new line under "Seven steps"; 15:48 MST: hero tagline under the title). Do not add copy, numbers or
 * claims here that are not in the issue.
 *
 * Template followed: docs/templates/site-routing-change.md (new route) and
 * docs/templates/module-form.md §12 (landing copy law). `hark-brief` named in
 * the issue does not exist in docs/templates.
 */

const TITLE = "Meta-Etalon — Infrastructure of the Golden Age";
const THESIS =
  "Entrepreneurship becomes radically simpler when you build directly from your own signal of uniqueness.";
const PLAY_NOW = "/";
/** Second door (launch plan L5; Sasha 2026-12-17: «YES!»): the Etalon Protocol's front door for makers. */
const BRING_MODULE = "/bring-your-module";

type Marker = { kind: "solid" | "outlined"; text: string };

type Step = {
  n: string;
  title: string;
  tag?: string;
  body: string;
  builtOn?: string[];
  today?: string;
  next?: string;
  /** A link under «Built on» (not a list item: the three items are approved as they are). */
  deeper?: { label: string; href: string };
  marker?: Marker;
};

const STEPS: Step[] = [
  {
    n: "01",
    title: "The thesis",
    body: "Entrepreneurship radically simplifies when you build directly from your signal of uniqueness.",
  },
  {
    n: "02",
    title: "The signal can be articulated, and it pays to",
    body: "It is possible, and extremely useful, to put this signal into words. The more precise the articulation, the more the business pours out of the person's unique signal like a waterfall. It reveals where their energy naturally flows, and every part of the business becomes a fractal of their uniqueness.",
  },
  {
    n: "03",
    title: "The uniqueness scanner",
    body: "A technology built for exactly this. It articulates the signal in minutes.",
  },
  {
    n: "04",
    title: "One laser focus in ~3 hours",
    body: "With facilitation, and an AI trained on examples of such businesses and a sequential playbook, the business strategy for one founder or a group comes together into one laser focus in about 3 hours of work.",
  },
  {
    n: "05",
    title: "Commercial readiness in 1 month",
    body: "The playbook continues, grounding the business into commercial readiness and an early product-market-fit signal within 1 month. First sales are guaranteed.",
    marker: { kind: "solid", text: "Tested and working up to here." },
  },
  {
    n: "06",
    title: "The Founders Collective",
    tag: "10% revenue share",
    body: "A simple, self-organizing, decentralized collective of collaborating sovereign founders. 10% revenue share to the collective, as a ladder, based on current financial results. Leave anytime, your IP is yours.",
    marker: { kind: "outlined", text: "Next stage: no one has reached it yet" },
  },
  {
    n: "07",
    title: "January 2027",
    tag: "January 2027 launch",
    body: "A game / digital village / online training center / social network / market / matchmaker / hyper-personalized AI activated through evolutionary self-awareness.",
    builtOn: [
      "A constellation of evolutionary holonic theories: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others",
      "A whole suite of transformational products, tested and sold",
      "And more",
    ],
    deeper: {
      // Sasha 2026-12-19 03:16 MST: «линкуй ее в /etalon» (the One Act landing of the Theory of Everything).
      label: "Theory of Everything: One Act, a meta-study of universal ontologies",
      href: "https://hark.com/site/d34c64f6-87d9-4104-9096-c936382983d5",
    },
    today: "Playable, roughly v0.8",
    next: "v1.0 beta likely in January",
  },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function EtalonPage() {
  const rootRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();

  // Scroll reveal. Content is visible without JS; the hiding class is only
  // added once the observer is ready, and never under reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("et-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    root.classList.add("et-anim");
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      root.classList.remove("et-anim");
    };
  }, []);

  const whyRaw = t("etalonWhy.items", { returnObjects: true }) as unknown;
  const whyItems = Array.isArray(whyRaw) ? (whyRaw as { t: string; b: string }[]) : [];

  return (
    <main ref={rootRef} className="et">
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
        />
        <div className="et-hero-shade" aria-hidden="true" />
        <div className="et-hero-copy">
          <h1>Meta-Etalon</h1>
          <p className="et-tagline">Kernel Module for the Golden Age Infrastructure</p>
          <p className="et-subtitle">Infrastructure of the Golden Age</p>
        </div>
      </section>

      {/* ETALON hero: function, mechanism, horizon (Sasha 2026-12-16 19:04 CST: «Делай сразу, на лендинг мета-эталона поставим»). EN/RU/ES via i18n keys etalonHero.* */}
      <section className="et-sec et-function" aria-labelledby="et-function-title">
        <div className="et-wrap et-narrow">
          <p className="et-built-label" data-reveal>{t("etalonHero.label")}</p>
          <p id="et-function-title" className="et-lede et-function-line" data-reveal style={delay(40)}>{t("etalonHero.fn")}</p>
          <p className="et-built-label" data-reveal style={delay(80)}>{t("etalonHero.stepsLabel")}</p>
          <ol className="et-mech" data-reveal style={delay(120)}>
            <li>{t("etalonHero.s1")}</li>
            <li>{t("etalonHero.s2")}</li>
            <li>{t("etalonHero.s3")}</li>
          </ol>
          <p className="et-horizon" data-reveal style={delay(160)}>{t("etalonHero.horizon")}</p>
        </div>
      </section>

      {/* Why etalons: synthesis of Sasha's article «Один мозг без авторов» (2026-12-17), the etalon-side conclusions.
          The "dead end" argument in full lives on /ai (no link: this page links only to Play now); loop and honest measure reuse aiLanding.* keys. EN/RU/ES. */}
      <section className="et-sec et-why" aria-labelledby="et-why-title">
        <div className="et-wrap et-narrow">
          <p className="et-built-label" data-reveal>{t("etalonWhy.label")}</p>
          <h2 id="et-why-title" data-reveal style={delay(40)}>{t("etalonWhy.title")}</h2>
          <p className="et-lede et-sub" data-reveal style={delay(80)}>{t("etalonWhy.lead")}</p>
          <ol className="et-why-list" data-reveal style={delay(120)}>
            {whyItems.map((it) => (
              <li key={it.t}><h3>{it.t}</h3><p>{it.b}</p></li>
            ))}
          </ol>
          <p className="et-lede et-sub" data-reveal>{t("aiLanding.loop")}</p>
          <p className="et-why-honest" data-reveal>{t("aiLanding.honest")}</p>
        </div>
      </section>

      <section className="et-sec et-lead">
        <div className="et-wrap et-narrow">
          <p className="et-lede">{THESIS}</p>
          <div className="et-cta">
            <Link className="et-btn" to={PLAY_NOW}>Play now</Link>
            <Link className="et-btn" to={BRING_MODULE}>Bring your module</Link>
          </div>
        </div>
      </section>

      {/* Seven steps */}
      <section className="et-sec" aria-labelledby="et-steps">
        <div className="et-wrap et-narrow">
          <h2 id="et-steps" data-reveal>Seven steps</h2>
          <p className="et-lede et-sub" data-reveal style={delay(60)}>
            From your unique signal and your business to a network of sovereign entrepreneurs playing a browser AI game of self-evolution.
          </p>

          <ol className="et-steps">
            {STEPS.map((s) => (
              <li key={s.n} className="et-step" data-reveal>
                <span className="et-step-n" aria-hidden="true">{s.n}</span>
                <div className="et-step-body">
                  <h3>
                    {s.title}
                    {s.tag && <span className="et-tag">{s.tag}</span>}
                  </h3>
                  <p>{s.body}</p>

                  {s.builtOn && (
                    <>
                      <p className="et-built-label">Built on:</p>
                      <ul className="et-built">
                        {s.builtOn.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {s.deeper && (
                        <p className="et-built-label">
                          <a href={s.deeper.href} target="_blank" rel="noopener noreferrer">
                            {s.deeper.label} →
                          </a>
                        </p>
                      )}
                    </>
                  )}

                  {(s.today || s.next) && (
                    <dl className="et-status">
                      {s.today && (
                        <div>
                          <dt>Today:</dt>
                          <dd>{s.today}</dd>
                        </div>
                      )}
                      {s.next && (
                        <div>
                          <dt>Next:</dt>
                          <dd>{s.next}</dd>
                        </div>
                      )}
                    </dl>
                  )}

                  {s.marker && (
                    <p className={`et-marker et-marker-${s.marker.kind}`}>{s.marker.text}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="et-sec et-close">
        <div className="et-wrap">
          <p className="et-lede et-close-lede" data-reveal>Find your signal today.</p>
          <div className="et-cta" data-reveal style={delay(80)}>
            <Link className="et-btn" to={PLAY_NOW}>Play now</Link>
            <Link className="et-btn" to={BRING_MODULE}>Bring your module</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
