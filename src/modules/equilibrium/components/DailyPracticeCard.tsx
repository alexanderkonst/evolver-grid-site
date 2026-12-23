import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Check, Play } from "lucide-react";
import { VideoModal } from "@/pages/Library";
import { moonPhaseName } from "@/lib/moonPhaseNames";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EquilibriumSectionCard } from "./EquilibriumSectionCard";
import {
  completeDailyPractice, dailyPracticeKey, localPracticeDate, pickDailyPractice,
  readDailyPracticeLogs, resolvePractice, updateDailyPracticeNote, type DailyPracticeLogs,
} from "../lib/dailyPractice";

const COPY = {
  en: { label: "Daily practice", cue: "One practice for today.", start: "Start", done: "Done", note: "What did you notice?", placeholder: "Optional, one line", reopen: "Open again" },
  ru: { label: "Практика на сегодня", cue: "Одна практика на сегодня.", start: "Начать", done: "Сделал", note: "Что заметил?", placeholder: "По желанию, одна строка", reopen: "Открыть снова" },
  es: { label: "Práctica diaria", cue: "Una práctica para hoy.", start: "Empezar", done: "Hecho", note: "¿Qué notaste?", placeholder: "Opcional, una línea", reopen: "Abrir de nuevo" },
};
const VERBS = {
  en: ["release", "receive", "see", "equip", "reap", "thank", "notice", "note"],
  ru: ["отпускай", "принимай", "смотри", "снаряжайся", "пожинай", "благодари", "замечай", "записывай"],
  es: ["suelta", "recibe", "mira", "equípate", "cosecha", "agradece", "nota", "anota"],
};

export function DailyPracticeCard({ userId, nowMs }: { userId?: string | null; nowMs: number }) {
  const { t, i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const lang = language === "ru" || language === "es" ? language : "en";
  const copy = COPY[lang];
  const [now, setNow] = useState(() => Date.now());
  // Unlike the shared slow cycle tick, this refreshes at local midnight,
  // even when the lunar phase has not changed, and on returning to the tab.
  useEffect(() => { setNow(Date.now()); }, [nowMs]);
  useEffect(() => {
    const next = new Date(now);
    next.setHours(24, 0, 0, 0);
    const refresh = () => setNow(Date.now());
    const onVisible = () => { if (!document.hidden) refresh(); };
    const timer = window.setTimeout(refresh, Math.max(1, next.getTime() - Date.now()));
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [now]);

  const key = dailyPracticeKey(userId);
  const load = (): DailyPracticeLogs => {
    try { return readDailyPracticeLogs(window.localStorage, key); } catch { return {}; }
  };
  const [stored, setStored] = useState(() => ({ key, logs: load() }));
  // Account changes remount below at the page boundary; key guard also
  // prevents a previous account's completion flashing on first render.
  const logs = stored.key === key ? stored.logs : load();
  const date = localPracticeDate(now);
  const done = logs[date];
  const pick = useMemo(() => pickDailyPractice(now), [now]);
  const item = done ? resolvePractice(done.practiceId) : pick.item;
  const phaseIndex = done?.lunarPhaseIndex ?? pick.lunarPhaseIndex;
  const [videoOpen, setVideoOpen] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!videoOpen) return;
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => { opener.current?.focus(); };
  }, [videoOpen]);

  const save = (update: (previous: DailyPracticeLogs) => DailyPracticeLogs) => {
    // Read newest disk state so repeat clicks/tabs preserve the first doneAt.
    const previous = { ...logs, ...load() };
    const next = update(previous);
    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch { /* In-memory fallback. */ }
    setStored({ key, logs: next });
  };
  const dateLabel = done ? new Date(`${done.date}T12:00:00`).toLocaleDateString(lang, { year: "numeric", month: "short", day: "numeric" }) : "";
  const openVideo = (button: HTMLButtonElement) => { opener.current = button; setVideoOpen(true); };

  return (
    <>
      <EquilibriumSectionCard id="daily-practice" className="mb-8">
        <div data-testid="daily-practice-card" data-practice-owner={userId ? "account" : "guest"} aria-label={copy.label} className="text-[color:var(--skin-text-primary,#0a1628)]">
          <p className="text-sm font-medium">{moonPhaseName(phaseIndex, t)} · {t(`village.clock.moonVerb.${phaseIndex}`, { defaultValue: VERBS[lang][phaseIndex] })}</p>
          <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight sm:text-3xl">{done?.practiceTitle ?? item.title}</h2>
          <p className="mt-2 text-sm">{[item.durationLabel, item.teacher].filter(Boolean).join(" · ")}</p>
          {!done ? (
            <>
              <p className="mt-4 text-base">{copy.cue}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button type="button" className="min-h-[44px] w-full sm:w-auto sm:flex-1" onClick={(e) => openVideo(e.currentTarget)}>
                  <Play className="mr-2 h-4 w-4" aria-hidden="true" />{copy.start}
                </Button>
                <Button type="button" variant="outline" className="min-h-[44px] w-full sm:w-auto sm:flex-1" onClick={() => { const timestamp = Date.now(); setNow(timestamp); save((previous) => completeDailyPractice(previous, timestamp)); }}>{copy.done}</Button>
              </div>
            </>
          ) : (
            <>
              <p role="status" className="mt-5 flex items-center gap-2 text-base font-medium"><Check className="h-4 w-4" aria-hidden="true" />{copy.done} · {dateLabel}</p>
              <label htmlFor="daily-practice-note" className="mt-5 block text-sm font-medium">{copy.note}</label>
              <Input id="daily-practice-note" className="mt-2 min-h-[44px] text-base" value={done.note ?? ""} maxLength={280} placeholder={copy.placeholder} onChange={(e) => save((previous) => updateDailyPracticeNote(previous, date, e.target.value))} />
              <button type="button" className="mt-3 min-h-[44px] rounded-lg px-2 text-sm underline underline-offset-4 focus-visible:outline focus-visible:outline-2" onClick={(e) => openVideo(e.currentTarget)}>{copy.reopen}</button>
            </>
          )}
        </div>
      </EquilibriumSectionCard>
      {videoOpen && createPortal(
        <div ref={dialog} role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[200] [&_button]:min-h-[44px] [&_button]:min-w-[44px]" onKeyDown={(e) => {
          if (e.key === "Escape") { e.preventDefault(); setVideoOpen(false); }
          if (e.key === "Tab") {
            const controls = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button, iframe") ?? []);
            const first = controls[0]; const last = controls[controls.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
          }
        }}>
          <VideoModal item={item} onClose={() => setVideoOpen(false)} />
        </div>, document.body,
      )}
    </>
  );
}