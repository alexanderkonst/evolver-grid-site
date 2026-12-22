import { useState } from "react";
import ReadinessRite from "@/components/excalibur/ReadinessRite";
import { readinessCopyFor } from "@/data/excaliburReadinessCopy";
import { useExcaliburReadiness } from "@/hooks/useExcaliburReadiness";
import type { SignalRecord } from "@/lib/excaliburSignals";
import type { LineLang } from "@/lib/uniquenessLine";

/**
 * The one button the stone always carries: «Я готов вытащить меч» (roadmap 4.1). Pressing it opens the
 * readiness rite. Once this moon's answers are sent, the stone says so in Sasha's own words
 * («Ожидайте ответа. Мы пришлём уведомление вам на почту.») and the button becomes «Изменить ответы»:
 * the second press in the same moon edits the same answers.
 */
const BTN =
  "min-h-[44px] px-4 rounded-md text-sm font-medium border transition-colors motion-reduce:transition-none";

interface Props {
  lang: LineLang;
  /** The language tag for dates, as the rest of the stone uses it. */
  dateLocale: string;
  signals: readonly SignalRecord[];
  signalsReady: boolean;
}

const ReadinessEntry = ({ lang, dateLocale, signals, signalsReady }: Props) => {
  const copy = readinessCopyFor(lang);
  const { status, ready, saved, draft, setDraft, begin, send, reload } = useExcaliburReadiness({ signals, signalsReady });
  const [open, setOpen] = useState(false);

  const openRite = () => {
    begin();
    setOpen(true);
  };

  return (
    <div className="mt-6 border-t border-[#2c3150]/15 pt-4" data-testid="excalibur-readiness">
      {status === "error" ? (
        <div role="alert">
          <p className="text-sm text-[rgba(44,49,80,0.75)]">{copy.loadFailed}</p>
          <button type="button" onClick={reload} className={`${BTN} border-[#2c3150]/40 text-[#2c3150] mt-2`}>
            {copy.retry}
          </button>
        </div>
      ) : (
        <>
          {saved ? (
            <div aria-live="polite" data-sent="true">
              <p className="text-[15px] font-semibold text-[#2c3150]">{copy.waitTitle}</p>
              <p className="text-sm text-[rgba(44,49,80,0.75)]">{copy.waitBody}</p>
              <p className="text-xs text-[rgba(44,49,80,0.55)] mt-1">{copy.sentOn(new Date(saved.created_at).toLocaleDateString(dateLocale))}</p>
            </div>
          ) : (
            <p className="text-sm text-[rgba(44,49,80,0.75)]">{copy.buttonHint}</p>
          )}
          <button
            type="button"
            onClick={openRite}
            disabled={!ready}
            className={`${BTN} mt-3 w-full sm:w-auto ${
              saved ? "border-[#2c3150]/40 text-[#2c3150]" : "bg-[#2c3150] text-white border-[#2c3150]"
            } disabled:opacity-40`}
          >
            {status === "loading" ? copy.loading : saved ? copy.buttonEdit : copy.button}
          </button>
        </>
      )}
      {open ? (
        <ReadinessRite
          copy={copy}
          lang={lang}
          draft={draft}
          onDraft={setDraft}
          alreadySent={!!saved}
          onSend={send}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </div>
  );
};

export default ReadinessEntry;
