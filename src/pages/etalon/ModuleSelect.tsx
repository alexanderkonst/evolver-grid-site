import { useTranslation } from "react-i18next";
import { ETALON_FACETS, pick } from "@/data/etalonFacets";

/** One select of every module, grouped by facet (used by «Adapt a module» and /etalon/lead). */
export function ModuleSelect({ id, value, onChange }: { id: string; value: string; onChange: (id: string) => void }) {
  const { t, i18n } = useTranslation();
  return (
    <select id={id} className="et-select" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{t("etalonPage.ways.choose")}</option>
      {ETALON_FACETS.map((facet) => (
        <optgroup key={facet.slug} label={`${facet.n} · ${pick(facet.name, i18n.language)}`}>
          {facet.modules.map((m) => (
            <option key={m.id} value={m.id}>
              {m.num} {m.name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
