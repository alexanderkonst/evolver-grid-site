import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import { LEADERSHIP_CIRCLE_BOARD, boardForModule } from "@/data/forumBoards";
import { useForumCapabilities, useForumSource } from "@/lib/forum/useForumSource";
import { EtalonShell } from "./EtalonShell";
import { forumErrorText } from "./ForumControls";
import { ModuleSelect } from "./ModuleSelect";

/** Where the Lead choice sends you. */
export function leadTarget(moduleId: string, whole: boolean): string | null {
  if (!moduleId) return null;
  if (whole) return `/etalon/forum/${LEADERSHIP_CIRCLE_BOARD}`;
  const board = boardForModule(moduleId);
  return board ? `/etalon/forum/${board}` : null;
}

/**
 * /etalon/lead (issue #714): choose a module, tick «lead the whole module».
 * Ticked → Leadership Circle board; unticked → the module's board.
 * Phase A: nothing stored, the button is a link. Phase B: when the forum source can write, the
 * choice (module, whole, name, optional contact) is saved first through ForumSource.saveLeadChoice;
 * ticking opens posting in the Leadership Circle («Кто отметит, в лидершип circle чат входит», Sasha 22:16).
 */
export default function EtalonLeadPage() {
  const { t } = useTranslation();
  const source = useForumSource();
  const { canPost: live } = useForumCapabilities();
  const navigate = useNavigate();
  const [moduleId, setModuleId] = useState("");
  const [whole, setWhole] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const target = leadTarget(moduleId, whole);
  const label = whole ? t("etalonPage.leadPage.goCircle") : t("etalonPage.leadPage.goBoard");

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!live || !target || busy) return;
    setBusy(true);
    setError("");
    try {
      await source.saveLeadChoice({ moduleId, leadWhole: whole, name: name.trim(), contact: contact.trim(), website });
      navigate(target);
    } catch (err) {
      setError(forumErrorText(t, err));
      setBusy(false);
    }
  };

  return (
    <EtalonShell back={{ to: "/etalon", label: t("etalonPage.title") }}>
      <SEO title={`${t("etalonPage.lead.title")} · ${t("etalonPage.title")}`} description={t("etalonPage.leadPage.lead")} path="/etalon/lead" />
      <h1>{t("etalonPage.lead.title")}</h1>
      <p className="et-lede">{t("etalonPage.leadPage.lead")}</p>

      <form className="et-form" onSubmit={save}>
        <label htmlFor="et-lead-module">{t("etalonPage.leadPage.select")}</label>
        <ModuleSelect id="et-lead-module" value={moduleId} onChange={setModuleId} />
        <label className="et-check">
          <input type="checkbox" checked={whole} onChange={(e) => setWhole(e.target.checked)} />
          <span>
            {t("etalonPage.leadPage.whole")}
            <small>{t("etalonPage.leadPage.wholeHint")}</small>
          </span>
        </label>
        {live && (
          <>
            <label htmlFor="et-lead-name">{t("etalonPage.forum.composer.name")}</label>
            <input id="et-lead-name" className="et-input" value={name} maxLength={60} autoComplete="name" required onChange={(e) => setName(e.target.value)} />
            <label htmlFor="et-lead-contact">{t("etalonPage.leadPage.contact")}</label>
            <input id="et-lead-contact" className="et-input" value={contact} maxLength={200} autoComplete="email" onChange={(e) => setContact(e.target.value)} />
            <div className="et-hp" aria-hidden="true">
              <label htmlFor="et-lead-website">Website</label>
              <input id="et-lead-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>
          </>
        )}
        <div>
          {live ? (
            <button type="submit" className="et-btn" disabled={!target || busy}>
              {label}
            </button>
          ) : target ? (
            <Link className="et-btn" to={target}>{label}</Link>
          ) : (
            <span className="et-btn" aria-disabled="true">{label}</span>
          )}
        </div>
        {error && (
          <p className="et-note et-error" role="status">
            {error}
          </p>
        )}
        <p className="et-note">{live ? t("etalonPage.leadPage.noteLive") : t("etalonPage.leadPage.note")}</p>
      </form>
    </EtalonShell>
  );
}
