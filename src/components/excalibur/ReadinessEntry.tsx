import BusinessDnaCard from "./BusinessDnaCard";
import { dnaCopy, doors, doorNames } from "@/data/businessDnaCopy";
import { useState } from "react";
import { Link } from "react-router-dom";
import ReadinessRite from "@/components/excalibur/ReadinessRite";
import { readinessCopyFor } from "@/data/excaliburReadinessCopy";
import type { useExcaliburReadiness } from "@/hooks/useExcaliburReadiness";
import type { LineLang } from "@/lib/uniquenessLine";

/**
 * The one button the stone always carries: «Я готов вытащить меч» (roadmap 4.1). Pressing it opens the
 * readiness rite. Once this moon's answers are sent, the stone says so in Sasha's own words
 * («Ожидайте ответа. Мы пришлём уведомление вам на почту.») and the button becomes «Изменить ответы»:
 * the second press in the same moon edits the same answers.
 *
 * Sasha's verdict (4.1 item 5b) is read from the same rows: «Да, готов» replaces the button with the
 * door to Built | PMF; «Пока нет» shows his line and holds the button until the next moon.
 */
/** Where «Да, готов» leads: the Built | PMF container (its door and enrolment). */
export const PMF_HREF = "/products/pmf";

const BTN = "min-h-[44px] px-4 rounded-md text-sm font-medium border transition-colors motion-reduce:transition-none";

interface Props {
  lang: LineLang;
  /** The language tag for dates, as the rest of the stone uses it. */
  dateLocale: string;
  /** The player's readiness for this moon and Sasha's verdict (read once by the stone, which also highlights the pointed signal). */
  readiness: ReturnType<typeof useExcaliburReadiness>;
}

const ReadinessEntry = ({ lang, dateLocale, readiness }: Props) => {
  const copy = readinessCopyFor(lang);
  const { status, ready, saved, view, draft, setDraft, begin, send, reload } = readiness;
  const v = copy.verdict;
  const line = view.verdict?.verdict_line ?? "";
  const pointed = view.verdict?.verdict_signal ? copy.signalNames[view.verdict.verdict_signal] : "";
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
          {view.passed ? (
            <div aria-live="polite" data-verdict="yes">
              <p className="text-[15px] font-semibold text-[#2c3150]">{v.yesTitle}</p>
              <p className="text-sm text-[rgba(44,49,80,0.75)]">{v.yesBody}</p>
              {line ? <SashaLine caption={v.fromSasha} line={line} /> : null}
              {/* a router link, so the language prefix (/ru, /es) of the page is kept */}
              <Link
                to={PMF_HREF}
                data-testid="excalibur-pmf-door"
                className={`${BTN} mt-3 inline-flex items-center justify-center w-full sm:w-auto bg-[#2c3150] text-white border-[#2c3150]`}
              >
                {v.yesCta}
              </Link>
            </div>
          ) : (
            <>
              {saved && !saved.verdict ? (
                <div aria-live="polite" data-sent="true">
                  <p className="text-[15px] font-semibold text-[#2c3150]">{copy.waitTitle}</p>
                  <p className="text-sm text-[rgba(44,49,80,0.75)]">{copy.waitBody}</p>
                  <p className="text-xs text-[rgba(44,49,80,0.55)] mt-1">
                    {copy.sentOn(new Date(saved.created_at).toLocaleDateString(dateLocale))}
                  </p>
                </div>
              ) : view.verdict?.verdict === "not_yet" ? (
                <div aria-live="polite" data-verdict="not_yet" className="mb-3">
                  <p className="text-[15px] font-semibold text-[#2c3150]">{v.noTitle}</p>
                  <p className="text-sm text-[rgba(44,49,80,0.75)]">{v.noBody}</p>
                  {line ? <SashaLine caption={v.fromSasha} line={line} /> : null}
                  {view.verdict.door && (
                    <p className="mt-2 font-medium">
                      {dnaCopy[lang].door} · {doorNames[lang][doors.indexOf(view.verdict.door)]}
                    </p>
                  )}
                  {pointed ? <p className="text-sm text-[#2c3150] mt-1">{v.pointed(pointed)}</p> : null}
                  {view.waitsForMoon ? <p className="text-sm text-[rgba(44,49,80,0.75)] mt-1">{v.noWait}</p> : null}
                </div>
              ) : (
                <p className="text-sm text-[rgba(44,49,80,0.75)]">{copy.buttonHint}</p>
              )}
              {/* «Пока нет» holds the button for this moon: one try per moon. The answers stay as Sasha read them. */}
              {view.waitsForMoon ? null : (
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
              )}
            </>
          )}
        </>
      )}
      {ready && <BusinessDnaCard lang={lang} cycle={saved?.cycle_start} answered={!!saved?.verdict || view.passed} />}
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

/** Sasha's own line, word for word. */
const SashaLine = ({ caption, line }: { caption: string; line: string }) => (
  <figure className="mt-2 border-l-2 border-[#2c3150]/30 pl-3" data-testid="excalibur-sasha-line">
    <figcaption className="text-xs text-[rgba(44,49,80,0.55)]">{caption}</figcaption>
    <blockquote className="text-[15px] text-[#2c3150] whitespace-pre-wrap break-words">{line}</blockquote>
  </figure>
);

export default ReadinessEntry;
