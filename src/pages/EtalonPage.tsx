import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import { ETALON_FACETS, REPO_BLOB, pick } from "@/data/etalonFacets";
import { ETALON_WAVES, getAdoptedCard } from "@/data/etalonWaves";
import { boardForModule } from "@/data/forumBoards";
import { HALL_OF_HONOR } from "@/data/hallOfHonor";
import { ModuleSelect } from "./etalon/ModuleSelect";
import "./EtalonPage.css";
import "./etalon/etalon-sections.css";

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
 *
 * Issue #714 (Sasha 2026-12-18 22:16 MST, «поставим просто ЭТАЛОН… сделай!»): the title is just
 * ETALON / ЭТАЛОН / ETALÓN (etalonPage.title), no «Meta-Etalon» / «Infrastructure of the Golden Age»
 * in the visible title or the SEO title. New i18n sections after the ETALON hero block, in order:
 * (a) six facets → /etalon/<facet>, (b) three waves, (c) ways in, (d) Lead → /etalon/lead.
 * The English-only sections below them are kept as they were (add, never break).
 */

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
      href: "/theory",
    },
    today: "Playable, roughly v0.8",
    next: "v1.0 beta likely in January",
  },
];

/** Ways in (issue #714 §1c): each to an existing route; the pages themselves are not touched. */
export const WAYS_IN = {
  play: PLAY_NOW,
  ai: "/ai-os",
  collective: "/collective",
  matchmaking: "/game/collaborate/matches",
  console: "/ai",
  shops: "/game/marketplace",
} as const;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function EtalonPage() {
  const rootRef = useRef<HTMLElement>(null);
  const { t, i18n } = useTranslation();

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
      <SEO title={t("etalonPage.title")} description={t("etalonHero.fn")} path="/etalon" />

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
          <h1 className="et-hero-title">{t("etalonPage.title")}</h1>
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


      {/* (a) The whole in one screen: six facets (issue #714 §1a). */}
      <section className="et-sec" aria-labelledby="et-facets-title">
        <div className="et-wrap">
          <p className="et-label" data-reveal>{t("etalonPage.facets.label")}</p>
          <h2 id="et-facets-title" data-reveal style={{ marginTop: 10 }}>{t("etalonPage.facets.title")}</h2>
          <p className="et-lede et-intro et-narrow" data-reveal>{t("etalonPage.facets.lead")}</p>
          <ul className="et-facets">
            {ETALON_FACETS.map((f) => (
              <li key={f.slug} data-reveal>
                <Link className="et-facet-tile" to={`/etalon/${f.slug}`}>
                  <span className="et-label">{t("etalonPage.facets.facet", { n: f.n })}</span>
                  <h3>{pick(f.name, i18n.language)}</h3>
                  <p>{pick(f.together, i18n.language)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* (b) Three calibration waves (issue #714 §1b; docs/02-strategy/modular_collaboration/campaign-01/waves.md). */}
      <section className="et-sec" aria-labelledby="et-waves-title">
        <div className="et-wrap et-narrow">
          <p className="et-label" data-reveal>{t("etalonPage.waves.label")}</p>
          <h2 id="et-waves-title" data-reveal style={{ marginTop: 10 }}>{t("etalonPage.waves.title")}</h2>
          <p className="et-lede et-intro" data-reveal>{t("etalonPage.waves.lead")}</p>
          <div className="et-waves">
            {ETALON_WAVES.map((wave) => {
              const cards = wave.authors.map((a) => (a.adoptedId ? getAdoptedCard(a.adoptedId) : undefined)).filter(Boolean);
              return (
                <article key={wave.n} className="et-wave" data-reveal>
                  <p className="et-label">{t("etalonPage.waves.wave", { n: wave.n })}</p>
                  <h3>{pick(wave.name, i18n.language)}</h3>
                  <span className="et-chip">{t(`etalonPage.waves.status.${wave.status}`)}</span>
                  <ol className="et-chain">
                    {wave.authors.map((a) => (
                      <li key={a.author}>
                        <strong>{a.author}</strong>
                        <span>{a.part}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="et-together">
                    <p className="et-label">{t("etalonPage.waves.together")}</p>
                    <p>{pick(wave.together, i18n.language)}</p>
                  </div>
                  {cards.length > 0 && (
                    <>
                      <p className="et-label" style={{ marginTop: 22 }}>{t("etalonPage.waves.adopted")}</p>
                      <div className="et-cards">
                        {cards.map((card) => card && (
                          <div key={card.id} className="et-card">
                            <a href={REPO_BLOB + card.path} target="_blank" rel="noopener noreferrer">{card.button}</a>
                            <p>{card.author}</p>
                            <p className="et-card-status">{t("etalonPage.waves.adoptedStatus")}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* (c) Ways in (issue #714 §1c): existing routes only. Adapt a module → that module's forum board. */}
      <WaysIn />

      {/* (d) Lead (issue #714 §1d). */}
      <section className="et-sec" aria-labelledby="et-lead-title">
        <div className="et-wrap et-narrow">
          <p className="et-label" data-reveal>{t("etalonPage.lead.label")}</p>
          <h2 id="et-lead-title" data-reveal style={{ marginTop: 10 }}>{t("etalonPage.lead.title")}</h2>
          <p className="et-lede et-intro" data-reveal>{t("etalonPage.lead.lead")}</p>
          <div className="et-cta" data-reveal>
            <Link className="et-btn" to="/etalon/lead">{t("etalonPage.lead.button")}</Link>
          </div>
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

      {/* Hall of Honor / Зал Чести / Salón de Honor (Sasha 2026-12-30 15:15 MST: «Отсюда я хочу взять этих людей и их вклад
          в Зал Чести. Сделай пожалуйста, таксономически, и размести на /etalon.»). Status: draft, Evolver.
          Data: src/data/hallOfHonor.ts; copy: etalonHonor.* (EN/RU/ES); lineage doc: docs/02-strategy/hall-of-honor-lineage.md. */}
      <HallOfHonor />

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

function WaysIn() {
  const { t } = useTranslation();
  const [adaptOpen, setAdaptOpen] = useState(false);
  const [moduleId, setModuleId] = useState("");
  const board = moduleId ? boardForModule(moduleId) : undefined;

  return (
    <section className="et-sec" aria-labelledby="et-ways-title">
      <div className="et-wrap et-narrow">
        <p className="et-label">{t("etalonPage.ways.label")}</p>
        <h2 id="et-ways-title" style={{ marginTop: 10 }}>{t("etalonPage.ways.title")}</h2>
        <ul className="et-ways">
          <li className="et-way"><Link className="et-btn" to={WAYS_IN.play}>{t("etalonPage.ways.play")}</Link></li>
          <li className="et-way"><Link className="et-btn" to={WAYS_IN.ai}>{t("etalonPage.ways.ai")}</Link></li>
          <li className="et-way">
            <Link className="et-btn" to={WAYS_IN.collective}>{t("etalonPage.ways.collective")}</Link>
            <Link className="et-way-sub" to={WAYS_IN.matchmaking}>{t("etalonPage.ways.matchmaking")}</Link>
          </li>
          <li className="et-way"><Link className="et-btn" to={WAYS_IN.console}>{t("etalonPage.ways.console")}</Link></li>
          <li className="et-way"><Link className="et-btn" to={WAYS_IN.shops}>{t("etalonPage.ways.shops")}</Link></li>
          <li className="et-way">
            <button
              type="button"
              className="et-btn"
              aria-expanded={adaptOpen}
              aria-controls="et-adapt"
              onClick={() => setAdaptOpen((v) => !v)}
            >
              {t("etalonPage.ways.adapt")}
            </button>
          </li>
        </ul>
        {adaptOpen && (
          <div id="et-adapt" className="et-picker">
            <label htmlFor="et-adapt-module"><p>{t("etalonPage.ways.adaptHint")}</p></label>
            <ModuleSelect id="et-adapt-module" value={moduleId} onChange={setModuleId} />
            <div>
              {board ? (
                <Link className="et-btn" to={`/etalon/forum/${board}`}>{t("etalonPage.ways.adaptGo")}</Link>
              ) : (
                <span className="et-btn" aria-disabled="true">{t("etalonPage.ways.adaptGo")}</span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function HallOfHonor() {
  const { t } = useTranslation();
  return (
    <section className="et-sec et-honor" aria-labelledby="et-honor-title">
      <div className="et-wrap et-narrow">
        <p className="et-built-label" data-reveal>{t("etalonHonor.label")}</p>
        <h2 id="et-honor-title" data-reveal style={delay(40)}>{t("etalonHonor.title")}</h2>
        <p className="et-lede et-sub" data-reveal style={delay(80)}>{t("etalonHonor.intro")}</p>
        <div className="et-honor-groups">
          {HALL_OF_HONOR.map((g) => (
            <section key={g.id} className="et-honor-group" data-reveal aria-labelledby={`et-honor-${g.id}`}>
              <h3 id={`et-honor-${g.id}`}>{t(`etalonHonor.groups.${g.id}`)}</h3>
              <ul className="et-honor-list">
                {g.people.map((h) => (
                  <li key={h.id}>
                    <strong>{t(`etalonHonor.people.${h.id}.name`)}</strong>
                    <span className="et-honor-year">{h.year}</span>
                    <p className="et-honor-idea">{t(`etalonHonor.people.${h.id}.idea`)}</p>
                    <p className="et-honor-village">
                      <b>{t("etalonHonor.village")}</b>
                      {t(`etalonHonor.people.${h.id}.village`)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="et-honor-note" data-reveal>{t("etalonHonor.note")}</p>
      </div>
    </section>
  );
}
