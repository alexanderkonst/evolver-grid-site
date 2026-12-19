import { Link, Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import { REPO_BLOB, getFacet, pick } from "@/data/etalonFacets";
import { getAdoptedCard } from "@/data/etalonWaves";
import { boardForModule } from "@/data/forumBoards";
import { EtalonShell } from "./EtalonShell";

/**
 * /etalon/<facet> (issue #714): one facet, its sub-facets in order, one module each:
 * what it is, how it works, what it is made of, the outside work it stands on, adopted cards,
 * and its forum board (FP1: the room and the module link both ways). Gaps say «open».
 * Unknown slug → /etalon.
 */
export default function EtalonFacetPage() {
  const { facet: slug } = useParams();
  const { t, i18n } = useTranslation();
  const facet = getFacet(slug);
  if (!facet) return <Navigate to="/etalon" replace />;

  const name = pick(facet.name, i18n.language);
  const together = pick(facet.together, i18n.language);

  return (
    <EtalonShell back={{ to: "/etalon", label: t("etalonPage.facetPage.back") }}>
      <SEO title={`${name} · ${t("etalonPage.title")}`} description={together} path={`/etalon/${facet.slug}`} />
      <p className="et-label" style={{ marginTop: 20 }}>{t("etalonPage.facets.facet", { n: facet.n })}</p>
      <h1 style={{ marginTop: 8 }}>{name}</h1>
      <p className="et-lede">{together}</p>

      <div className="et-modules">
        {facet.modules.map((m) => {
          const board = boardForModule(m.id);
          return (
            <article key={m.id} id={m.id} className="et-module">
              <div className="et-module-head">
                <span className="et-module-n">{m.num}</span>
                <h2>{m.name}</h2>
                {m.open && <span className="et-chip">{t("etalonPage.facetPage.open")}</span>}
              </div>
              <dl>
                <div>
                  <dt>{t("etalonPage.facetPage.what")}</dt>
                  <dd>{m.what}</dd>
                </div>
                <div>
                  <dt>{t("etalonPage.facetPage.how")}</dt>
                  <dd>{m.how}</dd>
                </div>
              </dl>
              {m.open && (
                <p className="et-module-open">
                  {t("etalonPage.facetPage.open")}: {m.open}
                </p>
              )}

              {m.docs.length > 0 && (
                <>
                  <h3>{t("etalonPage.facetPage.madeOf")}</h3>
                  <ul className="et-links">
                    {m.docs.map((doc) => (
                      <li key={doc.path + doc.title}>
                        <a href={REPO_BLOB + doc.path} target="_blank" rel="noopener noreferrer">{doc.title}</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {m.works.length > 0 && (
                <>
                  <h3>{t("etalonPage.facetPage.works")}</h3>
                  <ul className="et-links">
                    {m.works.map((wk) => (
                      <li key={wk.author + wk.work}>
                        {wk.author}, {wk.url ? (
                          <a href={wk.url} target="_blank" rel="noopener noreferrer"><cite>{wk.work}</cite></a>
                        ) : (
                          <cite>{wk.work}</cite>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {m.adoptedIds.length > 0 && (
                <>
                  <h3>{t("etalonPage.facetPage.adopted")}</h3>
                  <div className="et-cards">
                    {m.adoptedIds.map((id) => {
                      const card = getAdoptedCard(id);
                      if (!card) return null;
                      return (
                        <div key={id} className="et-card">
                          <a href={REPO_BLOB + card.path} target="_blank" rel="noopener noreferrer">{card.button}</a>
                          <p>{card.author}</p>
                          <p className="et-card-status">{t("etalonPage.waves.adoptedStatus")}</p>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {board && (
                <Link className="et-board-link" to={`/etalon/forum/${board}`}>
                  {t("etalonPage.facetPage.board")} →
                </Link>
              )}
            </article>
          );
        })}
      </div>

      <p className="et-note">
        <a className="et-way-sub" href={REPO_BLOB + facet.sourcePath} target="_blank" rel="noopener noreferrer">
          {t("etalonPage.facetPage.source")}
        </a>
      </p>
    </EtalonShell>
  );
}
