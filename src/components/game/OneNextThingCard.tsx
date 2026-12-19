import { useId } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { CharacterSheetData } from "@/hooks/useCharacterSheet";
import { useOneNextThing } from "@/hooks/useOneNextThing";
import { shiftLineFor } from "@/lib/nextThing";
import { tr } from "@/lib/villageCopy";

/**
 * OneNextThingCard: My AI's one recommendation on the Quest Board (issue #739).
 * Spec: docs/specs/my-ai/one-next-thing.md §6.
 *
 * One card: the kind, the item's name, why now (the item's own rule-11 shift line, with one model
 * sentence above it when there is one), and two buttons: Take and Later. The card waits until
 * one is pressed. No XP, no counter, no comparison. Renders nothing while there is nothing to
 * offer or the database part is missing, so the board is unchanged.
 * Mount it for a signed-in player once the sheet has loaded.
 */

const KIND_EN: Record<string, string> = {
  infographic: "Infographic",
  course: "Course",
  practice: "Practice",
  button: "Button",
  person: "Person",
};

const OneNextThingCard = ({ sheet }: { sheet: CharacterSheetData }) => {
  const { t, i18n } = useTranslation();
  const headingId = useId();
  const { card, busy, take, later } = useOneNextThing(sheet, !!sheet.userId);

  if (!card) return null;

  const lang = i18n.resolvedLanguage === "ru" ? "ru" : "en";
  const shift = shiftLineFor(card.item, lang);
  const kind = tr(t, `oneNextThing.kind.${card.item.kind}`, KIND_EN[card.item.kind] ?? card.item.kind);

  return (
    <section className="qb__group qb__next-thing" aria-labelledby={headingId}>
      <h2 id={headingId} className="qb__h">
        {tr(t, "oneNextThing.heading", "One next thing")}
      </h2>
      <div className="qb__row">
        <p className="qb__done-when-label">{kind}</p>
        <span className="qb__name">{card.item.title[lang]}</span>
        {card.why ? <p className="qb__done-when">{card.why}</p> : null}
        {shift ? (
          <dl className="qb__shift">
            <dt className="qb__done-when-label">{tr(t, "oneNextThing.labelWhen", "When")}</dt>
            <dd className="qb__done-when">{shift.when}</dd>
            <dt className="qb__done-when-label">{tr(t, "oneNextThing.labelWas", "Before")}</dt>
            <dd className="qb__done-when">{shift.was}</dd>
            <dt className="qb__done-when-label">{tr(t, "oneNextThing.labelNow", "After")}</dt>
            <dd className="qb__done-when">{shift.now}</dd>
          </dl>
        ) : null}
        <div className="qb__next-thing-actions">
          <Link className="mf__go" to={card.item.route} onClick={() => void take()}>
            {tr(t, "oneNextThing.take", "Take")} <span aria-hidden="true">→</span>
          </Link>
          <button type="button" className="qb__close" disabled={busy} onClick={() => void later()}>
            {tr(t, "oneNextThing.later", "Later")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default OneNextThingCard;
