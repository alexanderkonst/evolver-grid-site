import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import "./EtalonPage.css";
import "./AiPage.css";

/**
 * AiPage: public landing for the Console (Пульт / El Control), our AI.
 *
 * Route: /ai (public, no auth, no DB, no AI calls, no game shell). Same Moonlight register as /etalon
 * (reuses EtalonPage.css). Copy is Sasha's, 2026-12-17 («Имплементируй на лендинг … нашего ИИ», on /ai),
 * EN/RU/ES via i18n keys aiLanding.*. Do not add copy here that is not in those keys.
 *
 * Template followed: docs/templates/site-routing-change.md (new route), docs/templates/module-form.md §12.
 */
const AiPage = () => {
  const { t } = useTranslation();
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
      <section className="et-sec ai-reveal" aria-labelledby="ai-name">
        <div className="et-wrap et-narrow">
          <p className="ai-presenting">{t("aiLanding.presenting")}</p>
          <h1 id="ai-name">{t("aiLanding.name")}</h1>
          <p className="et-subtitle">{t("aiLanding.tagline")}</p>
        </div>
      </section>
    </main>
  );
};

export default AiPage;
