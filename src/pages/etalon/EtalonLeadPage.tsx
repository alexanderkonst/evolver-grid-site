import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import { LEADERSHIP_CIRCLE_BOARD, boardForModule } from "@/data/forumBoards";
import { EtalonShell } from "./EtalonShell";
import { ModuleSelect } from "./ModuleSelect";

/** Where the Lead choice sends you (Phase A: nothing is stored). */
export function leadTarget(moduleId: string, whole: boolean): string | null {
  if (!moduleId) return null;
  if (whole) return `/etalon/forum/${LEADERSHIP_CIRCLE_BOARD}`;
  const board = boardForModule(moduleId);
  return board ? `/etalon/forum/${board}` : null;
}

/**
 * /etalon/lead (issue #714, Phase A): choose a module, tick «lead the whole module».
 * Ticked → Leadership Circle board; unticked → the module's board.
 * No storage, no DB, no edge functions (Phase B stores the choice after Sasha's yes).
 */
export default function EtalonLeadPage() {
  const { t } = useTranslation();
  const [moduleId, setModuleId] = useState("");
  const [whole, setWhole] = useState(false);
  const target = leadTarget(moduleId, whole);
  const label = whole ? t("etalonPage.leadPage.goCircle") : t("etalonPage.leadPage.goBoard");

  return (
    <EtalonShell back={{ to: "/etalon", label: t("etalonPage.title") }}>
      <SEO title={`${t("etalonPage.lead.title")} · ${t("etalonPage.title")}`} description={t("etalonPage.leadPage.lead")} path="/etalon/lead" />
      <h1>{t("etalonPage.lead.title")}</h1>
      <p className="et-lede">{t("etalonPage.leadPage.lead")}</p>

      <div className="et-form">
        <label htmlFor="et-lead-module">{t("etalonPage.leadPage.select")}</label>
        <ModuleSelect id="et-lead-module" value={moduleId} onChange={setModuleId} />
        <label className="et-check">
          <input type="checkbox" checked={whole} onChange={(e) => setWhole(e.target.checked)} />
          <span>
            {t("etalonPage.leadPage.whole")}
            <small>{t("etalonPage.leadPage.wholeHint")}</small>
          </span>
        </label>
        <div>
          {target ? (
            <Link className="et-btn" to={target}>{label}</Link>
          ) : (
            <span className="et-btn" aria-disabled="true">{label}</span>
          )}
        </div>
        <p className="et-note">{t("etalonPage.leadPage.note")}</p>
      </div>
    </EtalonShell>
  );
}
