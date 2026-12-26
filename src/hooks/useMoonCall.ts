import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import type { CharacterSheetData } from "@/hooks/useCharacterSheet";
import { knownFromSheet, phrase } from "@/hooks/useOneNextThing";
import { NEXT_THING_CATALOG } from "@/data/nextThingCatalog";
import { shiftLineFor } from "@/lib/nextThing";
import {
  moonCycle,
  NOT_MINE_STEP_PREFIX,
  notMineStepId,
  pickMoonCall,
  withNotMine,
  type CallAnswer,
  type CallItem,
  type CallRow,
} from "@/lib/moonCall";
import { buildLine, toLineLang, type LineKnown, type LineNodeId, type LineNodeView } from "@/lib/uniquenessLine";

/**
 * useMoonCall: the Quest Board's one call of this moon (roadmap 4.3). Rule: src/lib/moonCall.ts.
 *
 * Where the answers live:
 *   signed in : the existing `next_thing_recommendations` table (row 5's), one row per call; the
 *               answer is its status (`taken` · `later`). No migration. Pressing the other answer
 *               edits the same row. «Не моё» closes the row as `expired` and writes one marker row,
 *               `nm-<item id>`, to `module_choices` (the table's status check allows nothing else).
 *   guest     : the same rows on this device (localStorage), so a first-time player gets the call too.
 * If the table is missing or unreadable the hook reports `none` and the board shows its menu as before.
 */

const TABLE = "next_thing_recommendations";
const COLUMNS = "id, item_id, kind, node, status, offered_at, resolved_at";
export const GUEST_KEY = "evolver.moonCall.guest.v1";
const GUEST_KEEP = 24;

interface CallStore {
  /** The player's own rows, newest first; null when the store cannot be read. */
  list(): Promise<CallRow[] | null>;
  insert(item: CallItem): Promise<CallRow | null>;
  answer(id: string, status: CallAnswer, itemId: string): Promise<void>;
}

// The table is not in the generated types until Lovable applies the migration.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const table = () => (supabase as any).from(TABLE);

const dbStore = (userId: string): CallStore => ({
  async list() {
    const { data, error } = await table()
      .select(COLUMNS)
      .eq("user_id", userId)
      .order("offered_at", { ascending: false })
      .limit(200);
    if (error) return null;
    // «Не моё» markers; unreadable reads as none (the call still works, only the marker is missed).
    let marks: string[] = [];
    try {
      const r = await supabase
        .from("module_choices")
        .select("step_id")
        .eq("user_id", userId)
        .like("step_id", `${NOT_MINE_STEP_PREFIX}%`);
      if (!r.error) marks = (r.data ?? []).map((m) => m.step_id);
    } catch {
      /* the markers are a nicety: the call still works without them */
    }
    return withNotMine((data ?? []) as CallRow[], marks);
  },
  async insert(item) {
    const { data, error } = await table()
      .insert({ user_id: userId, item_id: item.id, kind: item.kind, node: item.node })
      .select(COLUMNS)
      .single();
    return error || !data ? null : (data as CallRow);
  },
  async answer(id, status, itemId) {
    if (status === "not_mine") {
      const { error } = await supabase
        .from("module_choices")
        .insert({ user_id: userId, step_id: notMineStepId(itemId), choice_text: "not_mine" });
      // Marked before (another tab): the first marker stands.
      if (error && error.code !== "23505") throw error;
    }
    await table()
      .update({ status: status === "not_mine" ? "expired" : status, resolved_at: new Date().toISOString() })
      .eq("id", id);
  },
});

const readGuest = (): CallRow[] => {
  try {
    const raw = window.localStorage.getItem(GUEST_KEY);
    const rows = raw ? (JSON.parse(raw) as CallRow[]) : [];
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
};
const writeGuest = (rows: CallRow[]) => {
  try {
    window.localStorage.setItem(GUEST_KEY, JSON.stringify(rows.slice(0, GUEST_KEEP)));
  } catch {
    /* private mode: the call still shows, it just is not kept */
  }
};

export const guestStore: CallStore = {
  async list() {
    return readGuest().sort((a, b) => b.offered_at.localeCompare(a.offered_at));
  },
  async insert(item) {
    const row: CallRow = {
      id: `guest-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      item_id: item.id,
      kind: item.kind,
      node: item.node,
      status: "open",
      offered_at: new Date().toISOString(),
      resolved_at: null,
    };
    writeGuest([row, ...readGuest()]);
    return row;
  },
  async answer(id, status) {
    const at = new Date().toISOString();
    writeGuest(readGuest().map((r) => (r.id === id ? { ...r, status, resolved_at: at } : r)));
  },
};

export const lineKnownFromSheet = (s: CharacterSheetData): LineKnown => ({
  topTalent: s.topTalent,
  uniquenessPhrase: s.uniquenessPhrase,
  missionTitle: s.missionTitle,
  offerSaved: s.offerSaved,
  tagline: s.tagline,
  shifts: s.riteShifts,
  swordDrawn: s.swordDrawn,
});

export interface MoonCallView {
  why?: string;
  rowId: string;
  item: CallItem;
  /** The line node the call is for, in the player's language. */
  step: LineNodeView;
  answer: CallAnswer | null;
  /** When the next call comes (ms): the next moon's Intending. */
  nextMoon: number;
}

export type MoonCallState = { status: "loading" } | { status: "none" } | { status: "ready"; call: MoonCallView };

interface Held {
  rowId: string;
  item: CallItem;
  stepId: LineNodeId;
  answer: CallAnswer | null;
  nextMoon: number;
}

const answerListeners = new Set<(userId: CharacterSheetData["userId"], call: Held) => void>();

/** Mount once the sheet has loaded; `enabled` false (saving first, load failed) gives `none`. */
export function useMoonCall(sheet: CharacterSheetData & { isLoading: boolean }, enabled: boolean, preview = false) {
  const { i18n } = useTranslation();
  const lang = toLineLang(i18n.resolvedLanguage);
  const [held, setHeld] = useState<Held | null>(null);
  const [status, setStatus] = useState<"loading" | "none" | "ready">("loading");
  const [busy, setBusy] = useState(false);
  const ran = useRef(false);
  const userId = sheet.userId;
  const profileId = sheet.profileId;

  useEffect(() => {
    if (!enabled || ran.current) return;
    ran.current = true;
    let cancelled = false;
    const onAnswer = (owner: typeof userId, call: Held) => {
      if (owner !== userId) return;
      // The board may have minted the row after a preview started reading history.
      cancelled = true;
      setHeld(call);
      setStatus("ready");
    };
    answerListeners.add(onAnswer);
    const store = userId ? dbStore(userId) : guestStore;

    (async () => {
      const history = await store.list();
      if (cancelled) return;
      if (!history) return setStatus("none"); // table not deployed yet, or unreadable

      let practiceCount = 0;
      if (userId && profileId) {
        const { data } = await supabase.from("game_profiles").select("practice_count").eq("id", profileId).maybeSingle();
        practiceCount = Number((data as { practice_count?: number | null } | null)?.practice_count ?? 0);
      }
      const now = Date.now();
      const line = buildLine(lineKnownFromSheet(sheet), "en");
      const pick = pickMoonCall({ line, known: knownFromSheet(sheet, practiceCount), history, now });
      const { next } = moonCycle(now);
      if (cancelled) return;
      if (pick.status === "none") return setStatus("none");

      if (pick.status === "this-moon") {
        setHeld({ rowId: pick.row.id, item: pick.item, stepId: pick.step.id, answer: pick.answer, nextMoon: next });
        return setStatus("ready");
      }

      // Navigation can show the pick, but only opening the board makes an offer.
      if (preview) {
        setHeld({ rowId: "", item: pick.item, stepId: pick.step.id, answer: null, nextMoon: next });
        return setStatus("ready");
      }
      const row = await store.insert(pick.item);
      if (cancelled) return;
      if (!row) return setStatus("none"); // e.g. another tab minted the call first; the next visit reads it
      setHeld({ rowId: row.id, item: pick.item, stepId: pick.step.id, answer: null, nextMoon: next });
      setStatus("ready");
    })().catch(() => {
      // The call is a gift, not a gate: any failure leaves the board's menu as it was.
      if (!cancelled) setStatus("none");
    });

    return () => {
      cancelled = true;
      answerListeners.delete(onAnswer);
      ran.current = false;
    };
    // The pick runs once per mounted sheet; a later change of language only re-words it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, userId, profileId, preview]);

  const answer = useCallback(
    async (a: CallAnswer) => {
      if (preview || !held || held.answer === a) return;
      setBusy(true);
      const store = userId ? dbStore(userId) : guestStore;
      // Same record, edited: one call per moon, never a second one.
      const answered = { ...held, answer: a };
      answerListeners.forEach((notify) => notify(userId, answered));
      try {
        await store.answer(held.rowId, a, held.item.id);
      } finally {
        setBusy(false);
      }
    },
    [held, userId, preview],
  );

  const [reason, setReason] = useState<{ rowId: string; lang: string; text: string }>();
  useEffect(() => {
    if (preview || !userId || !enabled || !held || held.answer) return;
    const { item, rowId, stepId } = held;
    const catalog = NEXT_THING_CATALOG.find((c) => c.id === item.id);
    const step = buildLine(lineKnownFromSheet(sheet), lang).find((n) => n.id === stepId);
    const shift = catalog ? shiftLineFor(catalog, lang === "ru" ? "ru" : "en")
      : step && { when: step.when, was: "", now: step.now };
    if (!shift) return;
    let cancelled = false;
    void phrase(item, shift, lang).then((text) => {
      if (!cancelled && text) setReason({ rowId, lang, text });
    });
    return () => { cancelled = true; };
    // Only the selected item's static copy is sent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, userId, enabled, held, lang]);

  const state: MoonCallState = useMemo(() => {
    if (!enabled) return { status: sheet.isLoading ? "loading" : "none" };
    if (status !== "ready" || !held) return status === "ready" ? { status: "none" } : { status };
    const step = buildLine(lineKnownFromSheet(sheet), lang).find((n) => n.id === held.stepId);
    if (!step) return { status: "none" };
    const why = reason?.rowId === held.rowId && reason.lang === lang ? reason.text : undefined;
    return { status: "ready", call: { why, rowId: held.rowId, item: held.item, step, answer: held.answer, nextMoon: held.nextMoon } };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, sheet.isLoading, status, held, lang, reason, sheet.topTalent, sheet.uniquenessPhrase, sheet.missionTitle, sheet.offerSaved, sheet.tagline, sheet.riteShifts, sheet.swordDrawn]);

  return { state, busy, answer };
}
