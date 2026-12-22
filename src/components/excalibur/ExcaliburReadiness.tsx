import { useCallback, useState } from "react";
import ReadinessRite from "@/components/excalibur/ReadinessRite";
import { READY_COPY } from "@/data/excaliburReadinessCopy";
import type { SignalKey } from "@/data/excaliburSignalsCopy";
import { useExcaliburReadiness } from "@/hooks/useExcaliburReadiness";
import { useFocusMode } from "@/lib/focusMode";
import type { ReadinessDraft } from "@/lib/excaliburReadiness";
import type { SignalRecord } from "@/lib/excaliburSignals";
import type { LineLang } from "@/lib/uniquenessLine";

/**
 * The one button the stone always carries, «Я готов вытащить меч», and the rite it opens
 * (roadmap Step 4, 4.1 steps 2–3). One readiness per moon: pressing again in the same moon opens the same
 * answers to edit. The words stay while the rite is closed with «Не сейчас»; after a send, the next open
 * starts again from what was saved.
 */
const BTN =
  "min-h-[44px] px-4 rounded-md text-sm font-medium border transition-colors motion-reduce:transition-none";

interface Props {
  lang: LineLang;
  signals: readonly SignalRecord[];
  signalsReady: boolean;
  saveSignal: (signal: SignalKey, evidence: string) => Promise<void>;
}

const ExcaliburReadiness = ({ lang, signals, signalsReady, saveSignal }: Props) => {
  const readiness = useExcaliburReadiness({ signals, signalsReady, saveSignal });
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ReadinessDraft | null>(null);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);
  // Everything that is not the rite steps aside (the floating chat launcher), as on the 4.2 rite.
  useFocusMode(open);

  const begin = () => {
    setDraft((d) => d ?? readiness.initialDraft());
    setFailed(false);
    setOpen(true);
  };

  const close = useCallback(() => {
    setOpen(false);
    if (sent) {
      // Sent: the next open starts again from what was saved.
      setDraft(null);
      setStep(0);
      setSent(false);
    }
  }, [sent]);

  const send = async () => {
    if (!draft) return;
    setBusy(true);
    setFailed(false);
    try {
      await readiness.send(draft);
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const c = (k: keyof typeof READY_COPY) => READY_COPY[k][lang];
  const ready = readiness.status === "ready";

  return (
    <div className="mt-4 text-center" data-testid="excalibur-readiness">
      <button
        type="button"
        onClick={begin}
        disabled={!ready}
        className={`${BTN} bg-[#2c3150] text-white border-[#2c3150] disabled:opacity-40`}
      >
        {c("button")}
      </button>
      {readiness.status === "loading" ? (
        <p className="text-xs text-[rgba(44,49,80,0.6)] mt-2" aria-live="polite">
          {c("buttonLoading")}
        </p>
      ) : null}
      {readiness.status === "error" ? (
        <p className="text-sm text-[rgba(44,49,80,0.75)] mt-2" role="alert">
          {c("loadFailed")}{" "}
          <button type="button" onClick={readiness.reload} className="underline">
            {c("retry")}
          </button>
        </p>
      ) : null}
      {ready && readiness.sentThisMoon ? (
        <p className="text-sm text-[rgba(44,49,80,0.75)] mt-2" data-testid="readiness-sent-line">
          {c("sentThisMoon")}
        </p>
      ) : null}
      {open && draft ? (
        <ReadinessRite
          lang={lang}
          step={step}
          draft={draft}
          onDraft={setDraft}
          onStep={setStep}
          busy={busy}
          failed={failed}
          sent={sent}
          edit={readiness.sentThisMoon}
          onSend={send}
          onClose={close}
        />
      ) : null}
    </div>
  );
};

export default ExcaliburReadiness;
