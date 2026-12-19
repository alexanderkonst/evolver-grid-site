import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import "../EtalonPage.css";
import "./etalon-sections.css";

/**
 * Frame for the /etalon sub-pages (facets, lead, forum): same Moonlight register as /etalon,
 * one way home at the top (interface-etalon §3: where am I, next move, way home).
 */
export function EtalonShell({ back, children }: { back: { to: string; label: string }; children: ReactNode }) {
  const { hash, pathname } = useLocation();

  // Land on the anchored module or post (e.g. /etalon/game#messenger), else at the top.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash, pathname]);

  return (
    <main className="et et-page">
      <div className="et-sec et-page-sec">
        <div className="et-wrap et-narrow">
          <Link className="et-back" to={back.to}>
            <span aria-hidden="true">←</span> {back.label}
          </Link>
          {children}
        </div>
      </div>
    </main>
  );
}

export function formatDate(iso: string, lang: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(lang, { dateStyle: "medium" }).format(date);
}
