import { useState } from "react";
import { useTranslation } from "react-i18next";
import ExcaliburStone from "@/components/excalibur/ExcaliburStone";
import ReadinessEntry from "@/components/excalibur/ReadinessEntry";
import { SIGNAL_ORDER, copyFor, type SignalKey, type StoneCopy } from "@/data/excaliburSignalsCopy";
import { useExcaliburSignals } from "@/hooks/useExcaliburSignals";
import { EVIDENCE_MAX, bySignal, cleanEvidence, stoneView, type SignalRecord } from "@/lib/excaliburSignals";
import { toLineLang } from "@/lib/uniquenessLine";

/**
 * The stone and the four signals on the Excalibur page (roadmap Step 4, 4.1 step 1).
 * Phone first: one column, tap targets 44px or more, plain words. Under the four signals sits the one
 * button «Я готов вытащить меч» (the readiness rite, ReadinessEntry). Delivery to Sasha is a later issue.
 */
const BTN =
  "min-h-[44px] px-4 rounded-md text-sm font-medium border transition-colors motion-reduce:transition-none";

interface RowProps {
  signalKey: SignalKey;
  record: SignalRecord | null;
  copy: StoneCopy;
  language: string;
  /** False until the first read has finished: a row must not be edited before the player sees what is saved. */
  ready: boolean;
  onSave: (signal: SignalKey, evidence: string) => Promise<void>;
  onRemove: (signal: SignalKey) => Promise<void>;
}

const SignalRow = ({ signalKey, record, copy, language, ready, onSave, onRemove }: RowProps) => {
  const text = copy.signals[signalKey];
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sure, setSure] = useState(false);
  const fieldId = `signal-evidence-${signalKey}`;

  const begin = () => {
    setDraft(record?.evidence ?? "");
    setFailed(false);
    setEditing(true);
  };
  const stop = () => {
    setEditing(false);
    setFailed(false);
    setSure(false);
  };

  const submit = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await onSave(signalKey, draft);
      setEditing(false);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const takeBack = async () => {
    if (!sure) {
      setSure(true);
      return;
    }
    setBusy(true);
    try {
      await onRemove(signalKey);
      stop();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const canSave = cleanEvidence(draft) !== null && !busy;

  return (
    <li
      className="rounded-lg border border-[#2c3150]/15 bg-white/60 p-4"
      data-signal={signalKey}
      data-logged={record ? "true" : "false"}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center text-base font-semibold ${
            record ? "bg-[#2c3150] text-white border-[#2c3150]" : "border-[#2c3150]/40 text-[#2c3150]/70"
          }`}
        >
          {copy.letters[signalKey]}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-[#2c3150]">{text.name}</h3>
          <p className="text-sm text-[rgba(44,49,80,0.75)] mt-0.5">{text.question}</p>
        </div>
      </div>

      {record && !editing && (
        <div className="mt-3">
          <p className="text-[15px] text-[#2c3150] whitespace-pre-wrap break-words">{record.evidence}</p>
          <p className="text-xs text-[rgba(44,49,80,0.55)] mt-1">
            {copy.loggedOn(new Date(record.logged_at).toLocaleDateString(language))}
          </p>
        </div>
      )}

      {editing ? (
        <div className="mt-3">
          <label htmlFor={fieldId} className="block text-sm text-[rgba(44,49,80,0.75)] mb-1">
            {text.evidenceHint}
          </label>
          <textarea
            id={fieldId}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={text.placeholder}
            maxLength={EVIDENCE_MAX}
            rows={4}
            className="w-full rounded-md border border-[#2c3150]/30 bg-white p-3 text-base text-[#2c3150]"
          />
          {failed && (
            <p role="alert" className="text-sm text-red-700 mt-1">
              {copy.saveFailed}
            </p>
          )}
          <div className="flex flex-wrap gap-2 mt-2">
            <button
              type="button"
              onClick={submit}
              disabled={!canSave}
              className={`${BTN} bg-[#2c3150] text-white border-[#2c3150] disabled:opacity-40`}
            >
              {busy ? copy.saving : copy.save}
            </button>
            <button type="button" onClick={stop} disabled={busy} className={`${BTN} border-[#2c3150]/30 text-[#2c3150]`}>
              {copy.cancel}
            </button>
            {record && (
              <button
                type="button"
                onClick={takeBack}
                disabled={busy}
                className={`${BTN} border-transparent text-[rgba(44,49,80,0.7)] underline`}
              >
                {sure ? copy.takeBackSure : copy.takeBack}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-3">
          <button
            type="button"
            onClick={begin}
            disabled={!ready}
            className={`${BTN} border-[#2c3150]/40 text-[#2c3150] disabled:opacity-40`}
          >
            {record ? copy.edit : copy.logIt}
          </button>
        </div>
      )}
    </li>
  );
};

const ExcaliburStoneSection = () => {
  const { i18n } = useTranslation();
  const language = i18n?.language ?? "en";
  const copy = copyFor(language);
  const { rows, status, reload, save, remove } = useExcaliburSignals();
  const view = stoneView(rows);
  const records = bySignal(rows);

  const stateLine =
    status === "loading"
      ? copy.loading
      : view.state === "open"
        ? copy.stateOpen
        : view.state === "cracked"
          ? copy.stateSome(view.cracks)
          : copy.stateNone;

  return (
    <section aria-labelledby="excalibur-stone-title" className="px-4 pt-6 pb-2 max-w-xl mx-auto" data-testid="excalibur-stone">
      <h2 id="excalibur-stone-title" className="text-xl font-semibold text-[#2c3150]">
        {copy.title}
      </h2>
      <p className="text-sm text-[rgba(44,49,80,0.75)] mt-1">{copy.lead}</p>

      <div className="mt-4">
        <ExcaliburStone view={view} alt={copy.stoneAlt} />
        <p className="text-center text-sm text-[#2c3150] mt-2" aria-live="polite">
          {stateLine}
        </p>
      </div>

      {status === "error" ? (
        <div className="mt-4 text-center" role="alert">
          <p className="text-sm text-[rgba(44,49,80,0.75)]">{copy.loadFailed}</p>
          <button type="button" onClick={reload} className={`${BTN} border-[#2c3150]/40 text-[#2c3150] mt-2`}>
            {copy.retry}
          </button>
        </div>
      ) : (
        <ul className="mt-4 space-y-3" aria-busy={status === "loading"}>
          {SIGNAL_ORDER.map((key) => (
            <SignalRow
              key={key}
              signalKey={key}
              record={records[key]}
              copy={copy}
              language={language}
              ready={status === "ready"}
              onSave={save}
              onRemove={remove}
            />
          ))}
        </ul>
      )}
      <p className="text-xs text-[rgba(44,49,80,0.6)] mt-3">{copy.noIsNotFailure}</p>
      <ReadinessEntry
        lang={toLineLang(language.slice(0, 2).toLowerCase())}
        dateLocale={language}
        signals={rows}
        signalsReady={status === "ready"}
      />
    </section>
  );
};

export default ExcaliburStoneSection;
