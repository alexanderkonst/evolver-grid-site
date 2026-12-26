import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RITE_COPY, ritePath, type RiteDef } from "@/data/initiationRites";
import type { InitiationRiteApi } from "@/hooks/useInitiationRite";
import { useFocusMode } from "@/lib/focusMode";
import { RITE_TEXT_MAX, returnSentence } from "@/lib/initiationRite";
import type { LineLang } from "@/lib/uniquenessLine";
import "./InitiationRite.css";

/**
 * InitiationRite: one level walked as three quiet screens (roadmap row 4, step 4.2).
 * Grammar and copy rules: docs/templates/game-level.md §9.
 *
 *   Вход         the promise («Откроется: могу …»), one question, one field, what it costs. Empty is fine.
 *   Порог        one act in life. «Сделано» marks it with today's date. Nothing on the screen while the player is in life.
 *   Возвращение  the date of the act, the rule-11 line as the frame, the stem «Теперь я могу…», one field.
 *   (passed)     the sentence as it now sits on the line, and one next door.
 *
 * Every screen names the three stages at its top, the current one marked (judge FAIL #4, row 4).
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
  const navigate = useNavigate();
  const draftKey = "rite-entry:" + rite.id;
  const [door, setDoor] = useState(() => {
    try {
      const draft = sessionStorage.getItem(draftKey);
      return draft ?? "";
    } catch {
      return "";
    }
  });
  const [signIn, setSignIn] = useState(false);
  const [plan, setPlan] = useState<string>();
  const act = plan ?? api.marks.plan?.text ?? "";
  const [said, setSaid] = useState(c("stem"));
  const stage = api.status === "ready" ? api.stage : api.status;
  // Everything that is not the rite steps aside (the floating chat launcher), as on the reveal (#605 A3).
  useFocusMode(true);

  // A new beat is a new screen: the reader starts at its heading.
  useEffect(() => {
    if (stage === "threshold" || stage === "return" || stage === "done") heading.current?.focus();
  }, [stage]);

  // Вход → Порог → Возвращение, named on every screen; the one the player stands on is marked. On the passed
  // screen all three are walked and none is current. Names only: no numbers, no counter, no progress bar.
  const STAGES = [
    ["door", c("stageDoor")],
    ["threshold", c("stageThreshold")],
    ["return", c("stageReturn")],
  ] as const;
  const stages = (
    <ol className="rite__stages" aria-label={c("stages")}>
      {STAGES.map(([id, name], i) => {
        const at = STAGES.findIndex(([s]) => s === stage);
        const walked = stage === "done" || (at >= 0 && i < at);
        return (
          <li key={id} className="rite__stage" data-stage={id} data-walked={walked ? "true" : undefined} aria-current={id === stage ? "step" : undefined}>
            {name}
          </li>
        );
      })}
    </ol>
  );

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
      if (api.busy) return;
      if (api.guest) {
        setSignIn(true);
        try { sessionStorage.setItem(draftKey, door); } catch { /* storage disabled */ }
        return;
      }
      void api.enter(door).then((saved) => {
        if (saved) {
          try { sessionStorage.removeItem(draftKey); } catch { /* storage disabled */ }
        }
      });
    };
    return (
      <main className="rite" data-beat="door" lang={lang}>
        <form className="rite__col" onSubmit={submit}>
          {stages}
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
            onChange={(e) => { setDoor(e.target.value); setSignIn(false); }}
          />
          <p className="rite__cost">{c("doorCost")}</p>
          {failedLine}
          <div className="rite__actions">
            {signIn ? (
              <Link className="rite__go" to={`/auth?redirect=${encodeURIComponent(ritePath(rite.id))}`}>
                {c("signIn")}
              </Link>
            ) : (
              <button type="submit" className="rite__go" disabled={api.busy}>
                {c("enter")}
              </button>
            )}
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
          {stages}
          {answer ? (
            <figure className="rite__theirs">
              <figcaption className="rite__cap">{c("yourWords")}</figcaption>
              <blockquote>{answer}</blockquote>
            </figure>
          ) : null}
          <h1 id={headingId} className="rite__act" ref={heading} tabIndex={-1}>
            <label htmlFor={fieldId}>{rite.act[lang]}</label>
          </h1>
          <input
            id={fieldId}
            className="rite__field"
            value={act}
            maxLength={RITE_TEXT_MAX}
            onChange={(e) => setPlan(e.target.value)}
          />
          <p className="rite__quiet">{c("inLife")}</p>
          {failedLine}
          <div className="rite__actions">
            <button
              type="button"
              className="rite__go"
              disabled={api.busy || !act.trim()}
              onClick={() => void api.markDone(act)}
            >
              {c("did")}
            </button>
            <button type="button" className="rite__leave" disabled={api.busy}
              onClick={async () => {
                if (await api.savePlan(act)) navigate(home);
              }}
            >
              {c("notNowWaits")}
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (stage === "return") {
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (!api.busy && returnSentence(said)) void api.keepReturn(said);
    };
    const doneAt = api.marks.act ? dateOf(api.marks.act.at, lang) : "";
    return (
      <main className="rite" data-beat="return" lang={lang}>
        <form className="rite__col" onSubmit={submit}>
          {stages}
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
            {api.marks.act?.text}
          </h1>
          <label className="sr-only" htmlFor={fieldId}>{c("stem")}</label>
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
            <button type="submit" className="rite__go" disabled={api.busy || !returnSentence(said)}>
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
        {stages}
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
