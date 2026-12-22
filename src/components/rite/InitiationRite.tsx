import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { RITE_COPY, type RiteDef } from "@/data/initiationRites";
import type { InitiationRiteApi } from "@/hooks/useInitiationRite";
import { useFocusMode } from "@/lib/focusMode";
import { RITE_TEXT_MAX } from "@/lib/initiationRite";
import type { LineLang } from "@/lib/uniquenessLine";
import "./InitiationRite.css";

/**
 * InitiationRite: one level walked as three quiet screens (roadmap row 4, step 4.2).
 * Grammar and copy rules: docs/templates/game-level.md §9.
 *
 *   Вход         the promise («Откроется: могу …»), one question, one field, what it costs. Empty is fine.
 *   Порог        one act in life. «Сделал» marks it with today's date. Nothing on the screen while the player is in life.
 *   Возвращение  the date of the act, the rule-11 line as the frame, the stem «Теперь я могу…», one field.
 *   (passed)     the sentence as it now sits on the line, and one next door.
 *
 * No navigation, no counter, no score, no confetti, no sale. «Не сейчас» is on every beat and leaves the
 * door where it was. The word «посвящение» never appears. Phone first: one column, the field and the
 * button within thumb reach; the same column, wider type, on a desktop.
 */

export interface RiteFrame {
  /** Когда: the moment the shift is for (the line's node). */
  when: string;
  /** Стало: могу … (the line's node). */
  now: string;
}

export interface NextDoor {
  title: string;
  to: string;
}

interface Props {
  rite: RiteDef;
  lang: LineLang;
  frame: RiteFrame;
  api: InitiationRiteApi;
  /** The door after this one on the line, once the sentence is kept. */
  nextDoor: NextDoor | null;
  /** Where «Не сейчас» and «Моя линия» go. */
  home?: string;
}

const dateOf = (iso: string, lang: LineLang): string => {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? "" : new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" }).format(new Date(t));
};

const InitiationRite = ({ rite, lang, frame, api, nextDoor, home = "/path" }: Props) => {
  const c = (k: keyof typeof RITE_COPY) => RITE_COPY[k][lang];
  const headingId = useId();
  const fieldId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [door, setDoor] = useState("");
  const [said, setSaid] = useState("");
  const stage = api.status === "ready" ? api.stage : api.status;
  // Everything that is not the rite steps aside (the floating chat launcher), as on the reveal (#605 A3).
  useFocusMode(true);

  // A new beat is a new screen: the reader starts at its heading.
  useEffect(() => {
    if (stage === "threshold" || stage === "return" || stage === "done") heading.current?.focus();
  }, [stage]);

  const leave = (label: string) => (
    <Link className="rite__leave" to={home}>
      {label}
    </Link>
  );
  const failedLine = api.writeFailed ? (
    <p className="rite__failed" role="alert">
      {c("failed")}
    </p>
  ) : null;

  if (stage === "loading") {
    return (
      <main className="rite" data-beat="loading" lang={lang} aria-busy="true">
        <div className="rite__col">
          <p className="rite__quiet">{c("reading")}</p>
        </div>
      </main>
    );
  }

  if (stage === "failed") {
    return (
      <main className="rite" data-beat="failed" lang={lang}>
        <div className="rite__col">
          <p className="rite__quiet" role="alert">
            {c("failed")}
          </p>
          <div className="rite__actions">
            <button type="button" className="rite__go" onClick={api.retry}>
              {c("retry")}
            </button>
            {leave(c("notNow"))}
          </div>
        </div>
      </main>
    );
  }

  if (stage === "door") {
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (!api.busy) void api.enter(door);
    };
    return (
      <main className="rite" data-beat="door" lang={lang}>
        <form className="rite__col" onSubmit={submit}>
          <p className="rite__opens">
            {c("opens")} {frame.now}
          </p>
          <h1 id={headingId} className="rite__q" ref={heading} tabIndex={-1}>
            <label htmlFor={fieldId}>{rite.question[lang]}</label>
          </h1>
          <textarea
            id={fieldId}
            className="rite__field"
            rows={3}
            maxLength={RITE_TEXT_MAX}
            placeholder={rite.placeholder[lang]}
            value={door}
            onChange={(e) => setDoor(e.target.value)}
          />
          <p className="rite__cost">{c("doorCost")}</p>
          {failedLine}
          <div className="rite__actions">
            <button type="submit" className="rite__go" disabled={api.busy}>
              {c("enter")}
            </button>
            {leave(c("notNow"))}
          </div>
        </form>
      </main>
    );
  }

  if (stage === "threshold") {
    const answer = api.marks.door?.text;
    return (
      <main className="rite" data-beat="threshold" lang={lang}>
        <div className="rite__col">
          {answer ? (
            <figure className="rite__theirs">
              <figcaption className="rite__cap">{c("yourWords")}</figcaption>
              <blockquote>{answer}</blockquote>
            </figure>
          ) : null}
          <h1 id={headingId} className="rite__act" ref={heading} tabIndex={-1}>
            {rite.act[lang]}
          </h1>
          <p className="rite__cost">{rite.actCost[lang]}</p>
          <p className="rite__quiet">{c("inLife")}</p>
          {failedLine}
          <div className="rite__actions">
            <button
              type="button"
              className="rite__go"
              disabled={api.busy}
              onClick={() => void api.markDone(rite.act[lang])}
            >
              {c("did")}
            </button>
            {leave(c("notNowWaits"))}
          </div>
        </div>
      </main>
    );
  }

  if (stage === "return") {
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (!api.busy && said.trim()) void api.keepReturn(said);
    };
    const doneAt = api.marks.act ? dateOf(api.marks.act.at, lang) : "";
    return (
      <main className="rite" data-beat="return" lang={lang}>
        <form className="rite__col" onSubmit={submit}>
          {doneAt ? (
            <p className="rite__date">
              {c("doneOn")} {doneAt}
            </p>
          ) : null}
          <dl className="rite__frame">
            <div>
              <dt>{c("when")}</dt>
              <dd>{frame.when}</dd>
            </div>
            <div>
              <dt>{c("was")}</dt>
              <dd>{rite.was[lang]}</dd>
            </div>
            <div>
              <dt>{c("became")}</dt>
              <dd>{frame.now}</dd>
            </div>
          </dl>
          <h1 id={headingId} className="rite__q rite__stem" ref={heading} tabIndex={-1}>
            <label htmlFor={fieldId}>{c("stem")}</label>
          </h1>
          <textarea
            id={fieldId}
            className="rite__field"
            rows={3}
            maxLength={RITE_TEXT_MAX}
            value={said}
            onChange={(e) => setSaid(e.target.value)}
          />
          <p className="rite__cost">{c("dip")}</p>
          {failedLine}
          <div className="rite__actions">
            <button type="submit" className="rite__go" disabled={api.busy || !said.trim()}>
              {c("keep")}
            </button>
            {leave(c("notNow"))}
          </div>
        </form>
      </main>
    );
  }

  // Passed: the sentence as the line now holds it, and one next door.
  const kept = api.marks.return;
  return (
    <main className="rite" data-beat="done" lang={lang}>
      <div className="rite__col">
        <h1 id={headingId} className="rite__quiet rite__quiet--head" ref={heading} tabIndex={-1}>
          {c("onLine")}
        </h1>
        {kept ? (
          <figure className="rite__said">
            <blockquote>
              {c("stem").replace(/…$/, "")} {kept.text}
            </blockquote>
            <figcaption className="rite__cap">{dateOf(kept.at, lang)}</figcaption>
          </figure>
        ) : null}
        <div className="rite__actions">
          {nextDoor ? (
            <Link className="rite__go" to={nextDoor.to}>
              {c("nextDoor")}: {nextDoor.title} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
          {leave(c("seeLine"))}
        </div>
      </div>
    </main>
  );
};

export default InitiationRite;
