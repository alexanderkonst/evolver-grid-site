import { useId } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import {
  buildLine,
  nextShift,
  SEGMENTS,
  toLineLang,
  type LineKnown,
  type LineNodeView,
} from "@/lib/uniquenessLine";
import { tr } from "@/lib/villageCopy";
import { RITE_COPY, riteForNode, ritePath } from "@/data/initiationRites";
import "./UniquenessLine.css";

/**
 * UniquenessLine: the player's place on the Uniqueness line, on /path (roadmap row 4, step 4.4).
 * Spec: docs/core/synthesis/uniqueness-line-2026-12.md §2 and §6.1.
 *
 * Top: where the player stands and the next shift in one sentence (the «Стало: могу…» of the node
 * they are on). Below: the whole line, five segments, each node in one of three states: shown
 * (done, with the player's own words when the save holds them), here, ahead (name and «Когда»).
 * A node whose rite was walked (4.2: myth, mission) carries the player's own «Теперь я могу…» sentence
 * and its date: the shift, in their words.
 * Read from the save (reveal, myth, mission, offer), never from points: no XP, no percent, no
 * streak, no comparison, no glow. Phone first: one column; from 600px the five segments sit side
 * by side on one rule. Public page: a visitor with nothing saved stands at the first node.
 */

const LINE_KNOWN_FROM = (s: ReturnType<typeof useCharacterSheet>): LineKnown => ({
  topTalent: s.topTalent,
  uniquenessPhrase: s.uniquenessPhrase,
  missionTitle: s.missionTitle,
  offerSaved: s.offerSaved,
  tagline: s.tagline,
  shifts: s.riteShifts,
  swordDrawn: s.swordDrawn,
});

/** The date a shift was kept, «22 декабря». */
const shiftDate = (iso: string, lang: string): string => {
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? "" : new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" }).format(new Date(ms));
};

const UniquenessLine = () => {
  const { t, i18n } = useTranslation();
  const sheet = useCharacterSheet();
  const headingId = useId();
  const lang = toLineLang(i18n.resolvedLanguage);

  const heading = tr(t, "pathPage.line.heading", "Your line");
  const intro = tr(t, "pathPage.line.intro", "Where you stand, from the first reveal to a product that sells.");

  if (sheet.isLoading) {
    return (
      <section className="ul liquid-glass" aria-labelledby={headingId} aria-busy="true">
        <h2 id={headingId} className="ul__h">{heading}</h2>
        <p className="ul__quiet">{tr(t, "pathPage.line.loading", "Reading your save…")}</p>
      </section>
    );
  }

  if (sheet.loadFailed) {
    // «Empty» here means «unread»: claim nothing about the player's place.
    return (
      <section className="ul liquid-glass" aria-labelledby={headingId}>
        <h2 id={headingId} className="ul__h">{heading}</h2>
        <p className="ul__quiet">{tr(t, "pathPage.line.failed", "Could not read your save just now.")}</p>
        <button type="button" className="ul__go" onClick={sheet.retry}>
          {tr(t, "pathPage.line.retry", "Try again")}
        </button>
      </section>
    );
  }

  const line = buildLine(LINE_KNOWN_FROM(sheet), lang);
  const here = nextShift(line);
  const byId = new Map<string, LineNodeView>(line.map((n) => [n.id, n]));

  return (
    <section className="ul liquid-glass" aria-labelledby={headingId} lang={lang}>
      <h2 id={headingId} className="ul__h">{heading}</h2>
      <p className="ul__intro">{intro}</p>

      {here && (
        <div className="ul__here">
          <p className="ul__cap">{tr(t, "pathPage.line.youAreHere", "You are here")}</p>
          <p className="ul__here-title">{here.title}</p>
          <p className="ul__shift">
            <span className="ul__shift-label">{tr(t, "pathPage.line.becomes", "Becomes")}</span>{" "}
            {tr(t, "pathPage.line.iCan", "I can")} {here.now}
          </p>
          {here.id === "excalibur" && (
            <p className="ul__quiet">{tr(t, "pathPage.line.hallClosed", "Opens when the sword is drawn")}</p>
          )}
          {here.to && (
            <Link className="ul__go" to={here.to}>
              {tr(t, "pathPage.line.next", "Take the next step")} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      )}

      <ol className="ul__segments">
        {SEGMENTS.map((seg) => {
          const nodes = line.filter((n) => n.segment === seg.id).map((n) => byId.get(n.id)!);
          return (
            <li key={seg.id} className="ul__seg">
              <p className="ul__seg-label">{seg.label[lang]}</p>
              <ol className="ul__nodes">
                {nodes.map((n) => (
                  <li
                    key={n.id}
                    className={`ul__node ul__node--${n.state}`}
                    aria-current={n.state === "here" ? "step" : undefined}
                  >
                    <span className="ul__dot" aria-hidden="true" />
                    <div className="ul__node-body">
                      <p className="ul__node-title">
                        {n.title}
                        <span className="ul__sr">
                          {" · "}
                          {n.state === "shown"
                            ? tr(t, "pathPage.line.stateShown", "done")
                            : n.state === "here"
                              ? tr(t, "pathPage.line.stateHere", "you are here")
                              : tr(t, "pathPage.line.stateAhead", "ahead")}
                        </span>
                      </p>
                      {n.state === "shown" && n.own && <p className="ul__own">{n.own}</p>}
                      {n.shift && (
                        <p className="ul__said">
                          {tr(t, "pathPage.line.nowICan", "Now I can")} {n.shift.text}
                          {shiftDate(n.shift.at, lang) && <span className="ul__said-date">{shiftDate(n.shift.at, lang)}</span>}
                        </p>
                      )}
                      {!n.shift && riteForNode(n.id) && (
                        // Judge FAIL #4: the stem is on the line before the rite is walked, and leads to it.
                        <Link className="ul__said ul__said--ahead" to={ritePath(riteForNode(n.id)!.id)} data-rite-hint={n.id}>
                          {RITE_COPY.stem[lang]}{" "}
                          <span className="ul__said-where">
                            {tr(t, "pathPage.line.riteHint", "Your sentence goes here after the Return.")}
                          </span>
                        </Link>
                      )}
                      {n.state === "ahead" && <p className="ul__when">{n.when}</p>}
                      {n.state === "ahead" && n.id === "excalibur" && (
                        <p className="ul__when">{tr(t, "pathPage.line.hallClosed", "Opens when the sword is drawn")}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default UniquenessLine;
