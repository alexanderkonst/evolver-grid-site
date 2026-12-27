import { useId } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { MoonCallView } from "@/hooks/useMoonCall";
import { callTitle, isLineDoor, type CallAnswer } from "@/lib/moonCall";
import { toLineLang } from "@/lib/uniquenessLine";
import { tr } from "@/lib/villageCopy";

/**
 * MoonCallCard: the one call of this moon on the Quest Board (roadmap 4.3), where the menu was.
 *
 * One step on the player's Uniqueness line, one door, one phrase «why now» (the model's, else the
 * step's own «Когда» and «Стало: могу…»), three answers: Take · Later · Not mine. Answered, the card goes
 * quiet: it says what was answered and when the next call comes. «Later» or «Not mine» can still be taken
 * (same record); once taken there is only «Open». No count, no streak, no badge.
 */

const KIND_EN: Record<string, string> = {
  infographic: "Infographic",
  course: "Course",
  practice: "Practice",
  person: "Person",
};

interface Props {
  call: MoonCallView;
  busy: boolean;
  onAnswer: (a: CallAnswer) => void;
  /** The page already names the call (the Quest Board's heading): the card does not name it a second time. */
  named?: boolean;
}

const MoonCallCard = ({ call, busy, onAnswer, named = false }: Props) => {
  const { t, i18n } = useTranslation();
  const headingId = useId();
  const lang = toLineLang(i18n.resolvedLanguage);
  const { item, step, answer } = call;
  const done = step.state === "shown" && answer !== null;
  const date = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" }).format(new Date(call.nextMoon));
  const nextLine = String(
    t("moonCall.next", { date, defaultValue: "The next call comes with the next moon, on {{date}}." }),
  );
  // Model silent or slow: the fixed sentence is still this step's own «Когда» and «Стало: могу…».
  const fallbackWhy = String(
    t("moonCall.fallbackWhy", {
      when: step.when,
      now: step.now,
      defaultValue: "When {{when}}: after this I can {{now}}.",
    }),
  );
  const take = tr(t, "moonCall.take", "I'll take it");
  const later = tr(t, "moonCall.later", "Later");
  // «Не моё» (roadmap 4.3): this door is set aside for good and never offered again.
  const notMineButton = (
    <button type="button" className="qb__close" disabled={busy} onClick={() => onAnswer("not_mine")}>
      {tr(t, "moonCall.notMine", "Not mine")}
    </button>
  );

  const takeLink = (label: string, record: boolean) => (
    <Link className="mf__go" to={item.route} onClick={record ? () => onAnswer("taken") : undefined}>
      {label} <span aria-hidden="true">→</span>
    </Link>
  );
  const laterButton = (
    <button type="button" className="qb__close" disabled={busy} onClick={() => onAnswer("later")}>
      {later}
    </button>
  );

  return (
    <section className="qb__call" aria-labelledby={headingId} data-moon-call={done ? "done" : (answer ?? "open")} lang={lang}>
      {named ? null : <p className="qb__h qb__call-eyebrow">{tr(t, "moonCall.eyebrow", "This moon's call")}</p>}
      <h2 id={headingId} className="qb__call-step">
        {step.title}
      </h2>
      {isLineDoor(item) ? null : (
        <p className="qb__call-item">
          {/* «Button» is our word, not the player's: only a real kind (infographic, course, practice) is named. */}
          {item.kind === "button" ? null : (
            <span className="qb__done-when-label">{tr(t, `oneNextThing.kind.${item.kind}`, KIND_EN[item.kind] ?? item.kind)}</span>
          )}
          {callTitle(item, lang)}
        </p>
      )}
      <p className="qb__call-why">
        <span className="qb__done-when-label">{tr(t, "moonCall.whyNow", "Why now")}</span>
        {call.why || fallbackWhy}
      </p>

      {done || answer ? (
        <p className="qb__call-answered" role="status">
          {done
            ? tr(t, "moonCall.done", "Done this moon.")
            : answer === "taken"
              ? tr(t, "moonCall.taken", "You took this call.")
              : answer === "not_mine"
                ? tr(t, "moonCall.setAside", "You marked this call: not mine.")
                : tr(t, "moonCall.putOff", "You put this call off.")}{" "}
          {nextLine}
        </p>
      ) : null}

      {done ? null : (
        <div className="qb__call-actions">
          {answer === "taken" ? (
            // Taken is taken: one way on, no «Later» beside it.
            takeLink(tr(t, "moonCall.open", "Open"), false)
          ) : answer === "later" || answer === "not_mine" ? (
            takeLink(take, true)
          ) : (
            <>
              {takeLink(take, true)}
              {laterButton}
              {notMineButton}
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default MoonCallCard;
