/**
 * The Console tab of the air face: the Phoenix chain (docs/specs/my-ai/console-v1.md).
 * Five buttons, each label the result it gives. Button N opens when card N-1 exists; before that it
 * shows the «Opens when… Inside…» line. Each result is a card; button 5 hands its survivor to button 1
 * and the next lap starts. Nothing here sends anything outward.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, Copy, Lock, RotateCcw, Undo2 } from "lucide-react";
import type { PlayerCard } from "@/modules/zone-of-genius/yourAiCard";
import type { DialogueMessage } from "@/modules/zone-of-genius/yourAiTurn";
import { runConsoleButton } from "@/lib/console/consoleClient";
import { runStep, type Problem as StepProblem } from "@/lib/console/runStep";
import {
  BUTTON_IDS,
  CONSOLE_BUTTONS,
  MAX_CONTEXT_CHARS,
  buttonOf,
  cardPlainText,
  isUnlocked,
  normalizeLocale,
  readChain,
  startNextLap,
  writeChain,
  type ButtonId,
  type ChainState,
} from "@/lib/console/phoenixChain";
import { keepLesson, readLessons, removeLesson, runReturn } from "@/lib/console/returnLoop";
import ConsoleCardView from "./ConsoleCardView";
import ConsoleDial from "./ConsoleDial";
import ConsoleReturn, { type ReturnView } from "./ConsoleReturn";
import { ACCENT, HAIRLINE, INK, MUTED, PANEL, PILL, RAISED, SERIF } from "./consoleTheme";

type Problem = { button: ButtonId; kind: StepProblem; fromReturn?: boolean };

type Props = {
  /** Signed-in player id; null for a guest (a guest cannot call the model). */
  ownerId: string | null;
  /** Language of the answers: the player's locale. */
  language: string | undefined;
  /** The conversation so far, and the player card the conversation already builds. */
  messages: DialogueMessage[];
  getPlayerCard: () => PlayerCard | null;
};

const ConsolePanel = ({ ownerId, language, messages, getPlayerCard }: Props) => {
  const { t } = useTranslation();
  const locale = normalizeLocale(language);
  const [chain, setChainState] = useState<ChainState>(() => readChain(ownerId));
  const chainRef = useRef(chain);
  const [running, setRunning] = useState<ButtonId | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [goal, setGoal] = useState("");
  const goalInput = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState<ButtonId | null>(null);
  const runningRef = useRef(false);
  // Return loop v0: the owner's kept lessons (the etalon's second half) and each result's Return view.
  const [lessons, setLessons] = useState<string[]>(() => readLessons(ownerId));
  const lessonsRef = useRef(lessons);
  const [returns, setReturns] = useState<Partial<Record<ButtonId, ReturnView>>>({});
  const [returning, setReturning] = useState<ButtonId | null>(null);

  const commit = useCallback(
    (next: ChainState) => {
      chainRef.current = next;
      setChainState(next);
      writeChain(ownerId, next);
    },
    [ownerId],
  );

  useEffect(() => {
    if (copied === null) return;
    const timer = window.setTimeout(() => setCopied(null), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const run = async (id: ButtonId, from: ChainState = chainRef.current) => {
    if (runningRef.current) return;
    setProblem(null);
    // A re-run replaces this result and clears the ones after it: their Return views go too.
    setReturns((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => Number(k) < id)));
    runningRef.current = true;
    setRunning(id);
    try {
      const out = await runStep({
        chain: from,
        id,
        ownerId,
        playerCard: getPlayerCard(),
        messages,
        goal,
        locale,
        lessons: lessonsRef.current,
        call: (request) => runConsoleButton(request, !!ownerId),
      });
      commit(out.chain);
      if (out.kind === "ask-goal") goalInput.current?.focus();
      else if (out.kind === "problem") setProblem({ button: id, kind: out.problem });
    } finally {
      runningRef.current = false;
      setRunning(null);
    }
  };

  const returnStep = async (id: ButtonId) => {
    const rec = chainRef.current.cards[id];
    if (!rec || runningRef.current) return;
    setProblem(null);
    runningRef.current = true;
    setReturning(id);
    setReturns((prev) => ({ ...prev, [id]: { status: "checking" } }));
    try {
      const out = await runReturn({
        ownerId,
        id,
        record: rec,
        lap: chainRef.current.lap,
        lessons: lessonsRef.current,
        locale,
        call: (request) => runConsoleButton(request, !!ownerId),
      });
      setReturns((prev) => {
        const { [id]: _gone, ...rest } = prev;
        return out.kind === "card" ? { ...rest, [id]: { status: "card", card: out.card } }
          : out.kind === "aligned" ? { ...rest, [id]: { status: "aligned" } }
          : rest;
      });
      if (out.kind === "signin") setProblem({ button: id, kind: "signin", fromReturn: true });
      else if (out.kind === "problem") setProblem({ button: id, kind: out.problem, fromReturn: true });
    } finally {
      runningRef.current = false;
      setReturning(null);
    }
  };

  const decide = (id: ButtonId, keep: boolean) => {
    const view = returns[id];
    if (!view || view.status !== "card") return;
    if (keep) {
      // Keep is the only write.
      const next = keepLesson(ownerId, view.card.lesson);
      lessonsRef.current = next;
      setLessons(next);
    }
    setReturns((prev) => ({ ...prev, [id]: { status: keep ? "kept" : "dropped", card: view.card } }));
  };

  const dropLesson = (lesson: string) => {
    const next = removeLesson(ownerId, lesson);
    lessonsRef.current = next;
    setLessons(next);
  };

  const goNext = (id: ButtonId) => {
    if (id === 5) {
      // Button 5 feeds button 1: the survivor starts the next lap.
      const next = startNextLap(chainRef.current);
      commit(next);
      void run(1, next);
    } else {
      void run((id + 1) as ButtonId);
    }
  };

  const copy = async (id: ButtonId) => {
    const rec = chain.cards[id];
    if (!rec) return;
    try {
      await navigator.clipboard.writeText(cardPlainText(id, rec.data));
      setCopied(id);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  const problemLine = (id: ButtonId) => {
    if (!problem || problem.button !== id) return null;
    const text =
      problem.kind === "malformed" ? t("yourAiConsole.retryLine")
      : problem.kind === "cap" ? t("yourAiConsole.capLine")
      : problem.kind === "signin" ? t("yourAiConsole.signInLine")
      : t("yourAiConsole.failedLine");
    return (
      <p role="alert" className="text-[13px]" style={{ color: INK }}>
        {text}{" "}
        {(problem.kind === "malformed" || problem.kind === "failed") && (
          <button type="button" onClick={() => void (problem.fromReturn ? returnStep(id) : run(id))} className="underline underline-offset-4" style={{ color: ACCENT }}>
            {t("yourAiConsole.retry")}
          </button>
        )}
      </p>
    );
  };

  const action = `${PILL} !min-h-11`;

  return (
    <section aria-label={t("yourAiInstrument.console")} className="flex min-h-0 flex-1 flex-col gap-2" data-testid="console-panel">
      <p className="text-[13px] leading-snug" style={{ color: MUTED }}>{t("yourAiConsole.intro")}</p>
      <ConsoleDial chain={chain} locale={locale} />

      <ol className="m-0 min-h-0 flex-1 list-none space-y-2 overflow-y-auto p-0" aria-label={t("yourAiInstrument.console")}>
        {BUTTON_IDS.map((id) => {
          const b = buttonOf(id);
          const label = b.label[locale];
          const rec = chain.cards[id];
          const open = isUnlocked(chain, id);
          const busy = running === id;
          if (!open) {
            return (
              <li key={id} data-testid={`console-button-${id}`} data-state="locked">
                <div role="group" aria-label={label} className="rounded-xl px-3 py-2.5" style={{ border: `1px dashed ${HAIRLINE}`, color: MUTED }}>
                  <p className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: INK }}>
                    <Lock aria-hidden="true" className="h-3.5 w-3.5" />
                    {label}
                    <span className="sr-only">{t("yourAiConsole.closed")}</span>
                  </p>
                  <p className="text-[12px] leading-relaxed">{t(`yourAiConsole.locked.${id}`)}</p>
                </div>
              </li>
            );
          }
          return (
            <li key={id} data-testid={`console-button-${id}`} data-state={rec ? "done" : "open"} className="space-y-2">
              {id === 1 && !rec && (
                <label className="block space-y-1 text-[13px]" style={{ color: INK }}>
                  <span>{t("yourAiConsole.goalInput")}</span>
                  <input
                    ref={goalInput}
                    type="text"
                    value={goal}
                    maxLength={MAX_CONTEXT_CHARS}
                    onChange={(event) => setGoal(event.target.value)}
                    className="block w-full rounded-xl border px-3 py-2"
                    style={{ backgroundColor: RAISED, borderColor: HAIRLINE, color: INK }}
                  />
                </label>
              )}
              {rec ? (
                <div className="space-y-3 rounded-xl p-3" style={{ backgroundColor: RAISED, border: `1px solid ${HAIRLINE}` }}>
                  <h4 className="text-[17px] leading-tight" style={{ fontFamily: SERIF, fontWeight: 600, color: INK }}>{label}</h4>
                  <ConsoleCardView id={id} record={rec} />
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => void copy(id)} className={action} style={{ border: `1px solid ${HAIRLINE}`, color: INK }}>
                      {copied === id ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                      {copied === id ? t("yourAiConsole.copied") : t("yourAiConsole.copy")}
                    </button>
                    <button type="button" onClick={() => void run(id)} disabled={running !== null || returning !== null} className={`${action} disabled:opacity-50`} style={{ border: `1px solid ${HAIRLINE}`, color: INK }}>
                      <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                      {t("yourAiConsole.again")}
                    </button>
                    <button type="button" onClick={() => void returnStep(id)} disabled={running !== null || returning !== null} className={`${action} disabled:opacity-50`} style={{ border: `1px solid ${HAIRLINE}`, color: INK }}>
                      <Undo2 aria-hidden="true" className="h-3.5 w-3.5" />
                      {t("yourAiConsole.return.button")}
                    </button>
                    <button
                      type="button"
                      onClick={() => goNext(id)}
                      disabled={running !== null || returning !== null}
                      className={`${action} disabled:opacity-50`}
                      style={{ backgroundColor: ACCENT, color: PANEL, fontWeight: 600 }}
                    >
                      {t("yourAiConsole.next", { label: CONSOLE_BUTTONS[id === 5 ? 0 : id].label[locale] })}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {returns[id] && <ConsoleReturn id={id} view={returns[id]!} onKeep={() => decide(id, true)} onDrop={() => decide(id, false)} />}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void run(id)}
                  disabled={running !== null || returning !== null}
                  aria-busy={busy}
                  className={`${PILL} w-full justify-between rounded-xl !px-3 py-2 text-left disabled:opacity-60`}
                  style={{ backgroundColor: RAISED, border: `1px solid ${HAIRLINE}`, color: INK, fontWeight: 600 }}
                >
                  <span>{busy ? t("yourAiConsole.working") : label}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
                </button>
              )}
              {busy && rec && <p role="status" className="text-[13px] italic" style={{ color: MUTED }}>{t("yourAiConsole.working")}</p>}
              {problemLine(id)}
            </li>
          );
        })}
      </ol>

      {lessons.length > 0 && (
        <details className="text-[13px]" data-testid="console-lessons">
          <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center underline underline-offset-4 [&::-webkit-details-marker]:hidden" style={{ color: ACCENT }}>
            {t("yourAiConsole.return.keptCount", { n: lessons.length })}
          </summary>
          <ul className="m-0 list-none space-y-1 p-0" style={{ color: INK }}>
            {lessons.map((lesson) => (
              <li key={lesson} className="flex items-start justify-between gap-2">
                <span>{lesson}</span>
                <button
                  type="button"
                  onClick={() => dropLesson(lesson)}
                  aria-label={t("yourAiConsole.return.removeLabel", { lesson })}
                  className="min-h-11 shrink-0 px-2 underline underline-offset-4"
                  style={{ color: MUTED }}
                >
                  {t("yourAiConsole.return.remove")}
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
};

export default ConsolePanel;
