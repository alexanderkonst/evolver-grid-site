import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import "./EtalonPage.css";
import "./AiPage.css";

/**
 * AiPage: public landing for the Console (Пульт / El Control), our AI.
 *
 * Route: /ai (public, no auth, no DB, no AI calls, no game shell). Same Moonlight register as /etalon
 * (reuses EtalonPage.css). Copy is Sasha's, 2026-12-17: the opening lines and "Presenting" block verbatim;
 * the "why it matters / why now / two sides / how to help" sections are a synthesis of his article
 * «Один мозг без авторов» (same day). EN/RU/ES via i18n keys aiLanding.*. Do not add copy that is not in those keys.
 *
 * Template followed: docs/templates/site-routing-change.md (new route), docs/templates/module-form.md §12.
 */
type Item = { t: string; b: string };
const JOIN = "/";

const AiPage = () => {
  const { t } = useTranslation();
  const list = (key: string): Item[] => {
    const v = t(key, { returnObjects: true }) as unknown;
    return Array.isArray(v) ? (v as Item[]) : [];
  };
  const Items = ({ k }: { k: string }) => (
    <ol className="ai-items">
      {list(k).map((it) => (
        <li key={it.t}>
          <h3>{it.t}</h3>
          <p>{it.b}</p>
        </li>
      ))}
    </ol>
  );
  return (
    <main className="et ai-landing">
      <SEO title={`${t("aiLanding.name")} · ${t("aiLanding.tagline")}`} description={t("aiLanding.p1")} path="/ai" />

      <section className="et-sec ai-intro">
        <div className="et-wrap et-narrow">
          <p className="et-lede ai-line">{t("aiLanding.p1")}</p>
          <p className="et-lede ai-line">{t("aiLanding.p2")}</p>
          <p className="et-lede ai-line">{t("aiLanding.p3")}</p>
        </div>
      </section>

      <section className="et-sec" aria-labelledby="ai-dead">
        <div className="et-wrap et-narrow">
          <p className="ai-label">{t("aiLanding.deadLabel")}</p>
          <h2 id="ai-dead">{t("aiLanding.deadTitle")}</h2>
          <p className="et-lede ai-lead">{t("aiLanding.deadLead")}</p>
          <Items k="aiLanding.dead" />
        </div>
      </section>

      <section className="et-sec">
        <div className="et-wrap et-narrow">
          <p className="ai-label">{t("aiLanding.nowLabel")}</p>
          <p className="et-lede ai-strong">{t("aiLanding.now")}</p>
        </div>
      </section>

      <section className="et-sec ai-reveal" aria-labelledby="ai-name">
        <div className="et-wrap et-narrow">
          <p className="ai-presenting">{t("aiLanding.presenting")}</p>
          <h1 id="ai-name">{t("aiLanding.name")}</h1>
          <p className="et-subtitle">{t("aiLanding.tagline")}</p>
        </div>
      </section>

      <section className="et-sec">
        <div className="et-wrap et-narrow">
          <p className="ai-label">{t("aiLanding.sidesLabel")}</p>
          <p className="et-lede ai-lead">{t("aiLanding.sidesLead")}</p>
          <Items k="aiLanding.sides" />
          <p className="et-lede ai-lead">{t("aiLanding.loop")}</p>
          <p className="ai-honest">{t("aiLanding.honest")}</p>
        </div>
      </section>

      <section className="et-sec">
        <div className="et-wrap et-narrow">
          <p className="ai-label">{t("aiLanding.helpLabel")}</p>
          <Items k="aiLanding.help" />
          <p className="et-lede ai-strong ai-close">{t("aiLanding.close")}</p>
          <div className="et-cta">
            <Link className="et-btn" to={JOIN}>{t("aiLanding.cta")}</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AiPage;
