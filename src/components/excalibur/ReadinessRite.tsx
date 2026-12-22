import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { SIGNAL_ORDER } from "@/data/excaliburSignalsCopy";
import type { ReadinessCopy } from "@/data/excaliburReadinessCopy";
import { useFocusMode } from "@/lib/focusMode";
import {
  DNA_KEYS,
  DNA_MAX,
  EVIDENCE_MAX,
  WHY_MAX,
  cleanPhrase,
  type ReadinessDraft,
} from "@/lib/excaliburReadiness";
import type { LineLang } from "@/lib/uniquenessLine";
import "@/components/rite/InitiationRite.css";
import "./ReadinessRite.css";

/**
 * The readiness rite («Я готов вытащить меч»), roadmap Step 4, 4.1. A rite, not a form: a quiet full screen
 * in the 4.2 «Вход» shape (docs/templates/game-level.md §9), one question per screen, phone first.
 *
 *   five screens   one phrase each for Уникальность · Миф · Племя · Сдвиг · Переход, all required
 *   one more       the four signals as evidence (prefilled, optional) and «Почему ты готов сейчас?» (optional)
 *   after sending  «Ожидайте ответа. Мы пришлём уведомление вам на почту.» No deadline, no away flag.
 *
 * No counter, no score, no confetti. «Не сейчас» is on every screen and keeps what was typed.
 */

const LAST = DNA_KEYS.length; // index of the evidence screen

interface Props {
  copy: ReadinessCopy;
  lang: LineLang;
  draft: ReadinessDraft;
  onDraft: (next: ReadinessDraft) => void;
  /** True when this moon already has a sent readiness: the same answers are edited. */
  alreadySent: boolean;
  onSend: () => Promise<unknown>;
  onClose: () => void;
}

const ReadinessRite = ({ copy, lang, draft, onDraft, alreadySent, onSend, onClose }: Props) => {
  const headingId = useId();
  const fieldId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // Everything that is not the rite steps aside (the floating chat launcher), as on the reveal and the rites.
  useFocusMode(true);
  // Where the player was when the rite opened (the stone's button): focus goes back there on close.
  const opener = useRef<Element | null>(typeof document === "undefined" ? null : document.activeElement);

  // The rite is a layer of its own on <body>, outside the shell's stacking contexts, and while it is open
  // everything else on the page is inert: the shell header and its navigation can be neither clicked nor
  // reached by Tab, so the player cannot leave mid-answer and lose what was typed.
  useEffect(() => {
    const shut: Element[] = [];
    for (const el of Array.from(document.body.children)) {
      if (el.classList.contains("readiness") || el.hasAttribute("inert")) continue;
      el.setAttribute("inert", "");
      shut.push(el);
    }
    const back = opener.current;
    return () => {
      for (const el of shut) el.removeAttribute("inert");
      if (back instanceof HTMLElement && back.isConnected) back.focus();
    };
  }, []);

  // A new screen starts at its heading, for the screen reader and the keyboard.
  useEffect(() => {
    heading.current?.focus();
  }, [step, sent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Portalled to <body>: the shell's page-transition wrapper makes a stacking context, so inside it
  // z-index 60 could not rise above the mobile header (z-modal, 50) or the desktop panes.
  const shell = (beat: string, children: React.ReactNode) =>
    createPortal(
      <div className="readiness" role="dialog" aria-modal="true" aria-label={copy.dialogLabel}>
        <main className="rite" data-beat={beat} lang={lang}>
          {children}
        </main>
      </div>,
      document.body,
    );

  if (sent) {
    return shell(
      "sent",
      <div className="rite__col">
        <h1 id={headingId} className="rite__quiet rite__quiet--head" ref={heading} tabIndex={-1}>
          {copy.waitTitle}
        </h1>
        <p className="rite__cost">{copy.waitBody}</p>
        <div className="rite__actions">
          <button type="button" className="rite__go" onClick={onClose}>
            {copy.done}
          </button>
        </div>
      </div>,
    );
  }

  if (step < LAST) {
    const key = DNA_KEYS[step];
    const text = copy.steps[key];
    const ok = cleanPhrase(draft.dna[key]) !== null;
    const submit = (e: FormEvent) => {
      e.preventDefault();
      if (ok) setStep(step + 1);
    };
    return shell(
      `dna-${key}`,
      <form className="rite__col" onSubmit={submit} key={key}>
        {step === 0 ? <p className="rite__opens">{copy.opens}</p> : null}
        <p className="rite__cap">{text.name}</p>
        <p className="rite__opens">{text.line}</p>
        <h1 id={headingId} className="rite__q" ref={heading} tabIndex={-1}>
          <label htmlFor={fieldId}>{text.question}</label>
        </h1>
        <textarea
          id={fieldId}
          className="rite__field"
          rows={3}
          maxLength={DNA_MAX}
          placeholder={text.placeholder}
          value={draft.dna[key]}
          onChange={(e) => onDraft({ ...draft, dna: { ...draft.dna, [key]: e.target.value } })}
        />
        {step === 0 ? <p className="rite__cost">{copy.cost}</p> : null}
        <div className="rite__actions">
          <button type="submit" className="rite__go" disabled={!ok}>
            {copy.next}
          </button>
          {step > 0 ? (
            <button type="button" className="rite__leave readiness__link" onClick={() => setStep(step - 1)}>
              {copy.back}
            </button>
          ) : null}
          <button type="button" className="rite__leave readiness__link" onClick={onClose}>
            {copy.notNow}
          </button>
        </div>
      </form>,
    );
  }

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await onSend();
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return shell(
    "evidence",
    <form className="rite__col" onSubmit={send} key="evidence">
      <h1 id={headingId} className="rite__q" ref={heading} tabIndex={-1}>
        {copy.evidenceTitle}
      </h1>
      <p className="rite__opens">{copy.evidenceLead}</p>
      {SIGNAL_ORDER.map((key) => (
        <div className="readiness__signal" key={key} data-signal={key}>
          <label htmlFor={`${fieldId}-${key}`} className="rite__cap">
            {copy.signalNames[key]} · {copy.signalHints[key]}
          </label>
          <textarea
            id={`${fieldId}-${key}`}
            className="rite__field readiness__small"
            rows={2}
            maxLength={EVIDENCE_MAX}
            value={draft.signals[key]}
            onChange={(e) => onDraft({ ...draft, signals: { ...draft.signals, [key]: e.target.value } })}
          />
        </div>
      ))}
      <div className="readiness__signal">
        <label htmlFor={`${fieldId}-why`} className="rite__cap">
          {copy.whyQuestion}
        </label>
        <textarea
          id={`${fieldId}-why`}
          className="rite__field readiness__small"
          rows={3}
          maxLength={WHY_MAX}
          placeholder={copy.whyPlaceholder}
          value={draft.why}
          onChange={(e) => onDraft({ ...draft, why: e.target.value })}
        />
      </div>
      <p className="rite__cost">{copy.lastCost}</p>
      {failed ? (
        <p className="rite__failed" role="alert">
          {copy.failed}
        </p>
      ) : null}
      <div className="rite__actions">
        <button type="submit" className="rite__go" disabled={busy}>
          {busy ? copy.sending : alreadySent ? copy.sendEdit : copy.send}
        </button>
        <button type="button" className="rite__leave readiness__link" onClick={() => setStep(step - 1)} disabled={busy}>
          {copy.back}
        </button>
        <button type="button" className="rite__leave readiness__link" onClick={onClose} disabled={busy}>
          {copy.notNow}
        </button>
      </div>
    </form>,
  );
};

export default ReadinessRite;
