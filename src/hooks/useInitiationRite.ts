import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { RITE_STEP_PREFIX, riteStepId, type RiteBeat, type RiteId } from "@/data/initiationRites";
import { cleanRiteText, marksFrom, returnSentence, riteStage, type RiteMarks, type RiteRow, type RiteStage } from "@/lib/initiationRite";

/**
 * useInitiationRite: one rite's three beats for the signed-in player (roadmap 4.2). Rule: src/lib/initiationRite.ts.
 *
 * Where the beats live: the existing `module_choices` table, one row per beat (`rite-<id>-door`,
 * `rite-<id>-act`, `rite-<id>-return`). Own rows only (RLS); a row is written once and stays as written,
 * like a choice. No migration. The act's row is written when the player presses «Сделано»: its
 * `created_at` is the date the act was marked done.
 *
 * An empty door answer writes nothing (the table needs at least one character). That the player stepped
 * through is kept in this browser, so the door does not ask again on the next visit.
 */

const COLUMNS = "step_id, choice_text, created_at";
const ENTERED_KEY = "evolver.rite.entered.v1";

const readEntered = (userId: string, rite: RiteId): boolean => {
  try {
    const raw = window.localStorage.getItem(`${ENTERED_KEY}:${userId}`);
    const v = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    return v?.[rite] === true;
  } catch {
    return false;
  }
};

const writeEntered = (userId: string, rite: RiteId) => {
  try {
    const key = `${ENTERED_KEY}:${userId}`;
    const raw = window.localStorage.getItem(key);
    const v = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    window.localStorage.setItem(key, JSON.stringify({ ...v, [rite]: true }));
  } catch {
    /* private mode: the player moves on all the same, the door may ask again next visit */
  }
};

export interface InitiationRiteApi {
  guest: boolean;
  savePlan: (act: string) => Promise<boolean>;
  status: "loading" | "ready" | "failed";
  stage: RiteStage;
  marks: RiteMarks;
  /** A write is in flight. */
  busy: boolean;
  /** The last write did not go through. */
  writeFailed: boolean;
  /** Вход: the answer may be empty. */
  enter: (answer: string) => Promise<boolean>;
  /** Порог: «Сделано». `actText` is the act as the player wrote it. */
  markDone: (actText: string) => Promise<boolean>;
  /** Возвращение: the sentence after «Теперь я могу…» (the stem is stripped if typed). Must not be empty. */
  keepReturn: (sentence: string) => Promise<boolean>;
  retry: () => void;
}

export function useInitiationRite(rite: RiteId): InitiationRiteApi {
  const [userId, setUserId] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [rows, setRows] = useState<RiteRow[]>([]);
  const [entered, setEntered] = useState(false);
  const [busy, setBusy] = useState(false);
  const [writeFailed, setWriteFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setStatus("loading");
    (async () => {
      const { data } = await supabase.auth.getSession();
      const uid = data.session?.user.id ?? null;
      if (!live) return;
      if (!uid) return setStatus("ready");
      setUserId(uid);
      setEntered(readEntered(uid, rite));
      const { data: found, error } = await supabase
        .from("module_choices")
        .select(COLUMNS)
        .eq("user_id", uid)
        .like("step_id", `${RITE_STEP_PREFIX}${rite}-%`)
        .order("created_at", { ascending: false });
      if (!live) return;
      if (error) return setStatus("failed");
      setRows((found ?? []) as RiteRow[]);
      setStatus("ready");
    })().catch(() => {
      if (live) setStatus("failed");
    });
    return () => {
      live = false;
    };
  }, [rite, attempt]);

  const write = useCallback(
    async (beat: RiteBeat, text: string): Promise<boolean> => {
      if (!userId) return false;
      // Choices are insert-only. A revised plan gets a new row, never a completion date.
      const key = riteStepId(rite, beat);
      const stepId = beat === "plan" ? `${key}-${Date.now()}` : key;
      setBusy(true);
      setWriteFailed(false);
      try {
        const { data, error } = await supabase
          .from("module_choices")
          .insert({ user_id: userId, step_id: stepId, choice_text: text })
          .select(COLUMNS)
          .single();
        if (error) {
          // Written before (another tab, a retry): the first one stands.
          if (error.code === "23505") {
            const { data: first } = await supabase
              .from("module_choices")
              .select(COLUMNS)
              .eq("user_id", userId)
              .eq("step_id", stepId)
              .limit(1);
            if (first?.[0]) {
              setRows((prev) => [...prev.filter((r) => r.step_id !== stepId), first[0] as RiteRow]);
              return true;
            }
          }
          setWriteFailed(true);
          return false;
        }
        setRows((prev) => [data as RiteRow, ...prev.filter((r) => r.step_id !== stepId)]);
        return true;
      } catch {
        setWriteFailed(true);
        return false;
      } finally {
        setBusy(false);
      }
    },
    [rite, userId],
  );

  const enter = useCallback(
    async (answer: string) => {
      if (!userId) return false;
      const text = cleanRiteText(answer);
      if (text && !(await write("door", text))) return false;
      writeEntered(userId, rite);
      setEntered(true);
      return true;
    },
    [rite, userId, write],
  );

  const markDone = useCallback(async (actText: string) => write("act", cleanRiteText(actText) ?? actText), [write]);

  const keepReturn = useCallback(
    async (sentence: string) => {
      // The stem «Теперь я могу…» is on the screen: only what follows it is saved.
      const text = returnSentence(sentence);
      return text ? write("return", text) : false;
    },
    [write],
  );

  const marks = marksFrom(rite, rows);
  return {
    guest: !userId,
    savePlan: async (act) => {
      const text = cleanRiteText(act);
      return !text || text === marks.plan?.text || write("plan", text);
    },
    status,
    stage: riteStage(marks, entered),
    marks,
    busy,
    writeFailed,
    enter,
    markDone,
    keepReturn,
    retry: () => setAttempt((n) => n + 1),
  };
}
