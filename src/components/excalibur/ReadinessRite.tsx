import { useEffect, useId, useRef, type FormEvent } from "react";
import { DNA_COPY, READY_COPY, SIGNAL_LINES } from "@/data/excaliburReadinessCopy";
import { SIGNAL_ORDER } from "@/data/excaliburSignalsCopy";
import { DNA_ORDER, PHRASE_MAX, SIGNAL_MAX, WHY_MAX, cleanPhrase, type ReadinessDraft } from "@/lib/excaliburReadiness";
import type { LineLang } from "@/lib/uniquenessLine";
import "@/components/rite/InitiationRite.css";

/**
 * The readiness rite «Я готов вытащить меч» (roadmap Step 4, 4.1 steps 2–3): a quiet full screen in the 4.2
 * «Вход» shape (same grammar as src/components/rite/InitiationRite.tsx, same stylesheet).
 *
 *   screens 0–4  one Business DNA phrase each: Уникальность · Миф · Племя · Сдвиг · Переход. All required.
 *   screen 5     the four signals as evidence (prefilled from the stone, optional) and «Почему ты готов сейчас?».
 *   sent         «Ожидайте ответа. Мы пришлём уведомление вам на почту.» No deadline, no away flag.
 *
 * Controlled: the owner holds the draft and the step, so «Не сейчас» keeps the words. No counter, no score,
 * no confetti. Phone first: one column, the field and the one button within thumb reach.
 */

const LAST_DNA_STEP = DNA_ORDER.length - 1;

interface Props {
  lang: LineLang;
  step: number;
  draft: ReadinessDraft;
  onDraft: (next: ReadinessDraft) => void;
  onStep: (step: number) => void;
  busy: boolean;
  failed: boolean;
  /** Sent: the waiting screen. */
  sent: boolean;
  /** This moon already holds a readiness: the press edits it. */
  edit: boolean;
  onSend: () => void;
  onClose: () => void;
}

const ReadinessRite = ({ lang, step, draft, onDraft, onStep, busy, failed, sent, edit, onSend, onClose }: Props) => {
  const c = (k: keyof typeof READY_COPY) => READY_COPY[k][lang];
  const heading = useRef<HTMLHeadingElement>(null);
  const fieldId = useId();

  // A new screen is a new beat: the reader starts at its heading.
  useEffect(() => {
    heading.current?.focus();
  }, [step, sent]);

  // Escape is «Не сейчас».
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  const leave = (label: string) => (
    <button type="button" className="rite__leave" onClick={onClose} disabled={busy}>
      {label}
    </button>
  );

  let body: JSX.Element;

  if (sent) {
    body = (
      <main className="rite" data-beat="sent" lang={lang}>
        <div className="rite__col">
          <h1 className="rite__q" ref={heading} tabIndex={-1} data-testid="readiness-waiting">
            {c("waiting")}
          </h1>
          <div className="rite__actions">
            <button type="button" className="rite__go" onClick={onClose}>
              {c("close")}
            </button>
          </div>
        </div>
      </main>
    );
  } else if (step <= LAST_DNA_STEP) {
    const key = DNA_ORDER[step];
    const t = DNA_COPY[key];
    const value = draft.dna[key];
    const ok = cleanPhrase(value) !== null;
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (ok) onStep(step + 1);
    };
    body = (
      <main className="rite" data-beat={`dna-${key}`} lang={lang}>
        <form className="rite__col" onSubmit={submit}>
          <p className="rite__opens">{step === 0 ? c("intro") : t.name[lang]}</p>
          <h1 className="rite__q" ref={heading} tabIndex={-1}>
            <label htmlFor={fieldId}>{t.question[lang]}</label>
          </h1>
          <textarea
            id={fieldId}
            className="rite__field"
            rows={3}
            maxLength={PHRASE_MAX}
            placeholder={t.placeholder[lang]}
            value={value}
            onChange={(e) => onDraft({ ...draft, dna: { ...draft.dna, [key]: e.target.value } })}
          />
          <p className="rite__cost">{t.what[lang]}</p>
          <div className="rite__actions">
            <button type="submit" className="rite__go" disabled={!ok}>
              {c("next")}
            </button>
            {step > 0 ? (
              <button type="button" className="rite__leave" onClick={() => onStep(step - 1)}>
                {c("back")}
              </button>
            ) : null}
            {leave(c("notNow"))}
          </div>
        </form>
      </main>
    );
  } else {
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (!busy) onSend();
    };
    body = (
      <main className="rite" data-beat="closing" lang={lang}>
        <form className="rite__col" onSubmit={submit}>
          <h1 className="rite__quiet rite__quiet--head" ref={heading} tabIndex={-1}>
            {c("closing")}
          </h1>
          <p className="rite__cost">{c("closingHint")}</p>
          {SIGNAL_ORDER.map((k) => {
            const id = `${fieldId}-${k}`;
            return (
              <div key={k} data-signal={k}>
                <label htmlFor={id} className="rite__cap">
                  {SIGNAL_LINES[k].name[lang]} · {SIGNAL_LINES[k].prompt[lang]}
                </label>
                <textarea
                  id={id}
                  className="rite__field"
                  rows={2}
                  maxLength={SIGNAL_MAX}
                  value={draft.signals[k]}
                  onChange={(e) => onDraft({ ...draft, signals: { ...draft.signals, [k]: e.target.value } })}
                />
              </div>
            );
          })}
          <div data-field="why-now">
            <label htmlFor={`${fieldId}-why`} className="rite__cap">
              {c("whyNow")}
            </label>
            <textarea
              id={`${fieldId}-why`}
              className="rite__field"
              rows={3}
              maxLength={WHY_MAX}
              value={draft.whyNow}
              onChange={(e) => onDraft({ ...draft, whyNow: e.target.value })}
            />
          </div>
          <p className="rite__cost">{c("optional")}</p>
          {failed ? (
            <p className="rite__failed" role="alert">
              {c("failed")}
            </p>
          ) : null}
          <div className="rite__actions">
            <button type="submit" className="rite__go" disabled={busy}>
              {busy ? c("sending") : edit ? c("sendEdit") : c("send")}
            </button>
            <button type="button" className="rite__leave" onClick={() => onStep(LAST_DNA_STEP)} disabled={busy}>
              {c("back")}
            </button>
            {leave(c("notNow"))}
          </div>
        </form>
      </main>
    );
  }

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto" role="dialog" aria-modal="true" data-testid="readiness-rite">
      {body}
    </div>
  );
};

export default ReadinessRite;
