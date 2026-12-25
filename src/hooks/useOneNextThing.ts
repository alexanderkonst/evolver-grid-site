import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import type { CharacterSheetData } from "@/hooks/useCharacterSheet";
import type { CatalogItem } from "@/data/nextThingCatalog";
import {
  nextThing,
  shiftLineFor,
  staleOpenRows,
  type HistoryRow,
  type KnownResults,
} from "@/lib/nextThing";

/**
 * useOneNextThing: the card's data. Spec: docs/specs/my-ai/one-next-thing.md.
 *
 * Reads the player's own recommendation history, asks the pure pick rule (`nextThing`) for the
 * single card, mints it as an `open` row when it is new, and asks the model for one phrasing
 * sentence once (stored in the row). If the table or the function is missing the card simply
 * does not show (`card = null`): the Quest Board is unchanged.
 *
 * Mount it for a signed-in player with a loaded sheet. No XP, no comparison, nothing is sent
 * beyond the selected item and its shift.
 */

const TABLE = "next_thing_recommendations";
const WHY_TIMEOUT_MS = 3000;

export interface NextThingCard {
  rowId: string;
  item: CatalogItem;
  /** The model's one sentence; empty when it is off or failed (the shift line stands alone). */
  why: string;
}

type Row = HistoryRow & { id: string; why_text: string | null };

/** The save → what My AI knows (spec §2). */
export function knownFromSheet(sheet: CharacterSheetData, practiceCount: number): KnownResults {
  return {
    topTalent: !!sheet.topTalent,
    qolDone: !!sheet.qol,
    resourcesDone: sheet.assets.count > 0,
    mythSaved: !!sheet.uniquenessPhrase,
    missionSaved: !!sheet.missionTitle,
    practiceCount,
    victories: sheet.victories,
    signals: [],
  };
}

// The table is not in the generated types until Lovable applies the migration.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const table = () => (supabase as any).from(TABLE);

export async function phrase(
  item: Pick<CatalogItem, "kind" | "title">,
  shift: { when: string; was: string; now: string },
  language: "ru" | "en" | "es",
): Promise<string> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const call = supabase.functions.invoke("suggest-next-quest", {
      body: {
        mode: "one-next-thing-why",
        item: { title: item.title[language] ?? item.title.en, kind: item.kind },
        shift,
        target_language: language,
      },
    });
    const timeout = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("timeout")), WHY_TIMEOUT_MS); });
    const { data, error } = await Promise.race([call, timeout]);
    if (error) return "";
    const why = typeof data?.why === "string" ? data.why.trim() : "";
    return /^[^.!?\n]+[.!?]$/u.test(why) ? why : "";
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

export function useOneNextThing(sheet: CharacterSheetData, enabled: boolean) {
  const { i18n } = useTranslation();
  const [card, setCard] = useState<NextThingCard | null>(null);
  const [busy, setBusy] = useState(false);
  const ran = useRef(false);
  const userId = sheet.userId;
  const profileId = sheet.profileId;

  useEffect(() => {
    if (!enabled || !userId || ran.current) return;
    ran.current = true;
    let cancelled = false;

    (async () => {
      const { data: rows, error } = await table()
        .select("id, item_id, kind, node, status, why_text, offered_at, resolved_at")
        .eq("user_id", userId)
        .order("offered_at", { ascending: false })
        .limit(200);
      if (error || cancelled) return; // table not deployed yet, or unreadable: no card.
      let history = (rows ?? []) as Row[];

      let practiceCount = 0;
      if (profileId) {
        const { data: profile } = await supabase.from("game_profiles").select("practice_count").eq("id", profileId).maybeSingle();
        practiceCount = Number((profile as { practice_count?: number | null } | null)?.practice_count ?? 0);
      }
      const known = knownFromSheet(sheet, practiceCount);

      // Close what is no longer true (item left the catalog, node met meanwhile).
      const stale = staleOpenRows(known, history);
      if (stale.length > 0) {
        const ids = history.filter((h) => stale.includes(h)).map((h) => h.id);
        await table().update({ status: "expired", resolved_at: new Date().toISOString() }).in("id", ids);
        history = history.map((h) => (ids.includes(h.id) ? { ...h, status: "expired" as const } : h));
      }

      const result = nextThing(known, history);
      if (cancelled || result.status === "none") return;

      if (result.status === "waiting") {
        const row = history.find((h) => h === result.row)!;
        setCard({ rowId: row.id, item: result.item, why: row.why_text ?? "" });
        return;
      }

      const { data: inserted, error: insertError } = await table()
        .insert({ user_id: userId, item_id: result.item.id, kind: result.item.kind, node: result.node })
        .select("id")
        .single();
      if (insertError || !inserted || cancelled) return; // e.g. another tab minted one first.
      setCard({ rowId: inserted.id as string, item: result.item, why: "" });

      const lang = i18n.resolvedLanguage === "ru" ? "ru" : "en";
      const shift = shiftLineFor(result.item, lang);
      if (!shift) return;
      const why = await phrase(result.item, shift, i18n.resolvedLanguage === "es" ? "es" : lang);
      if (!why || cancelled) return;
      await table().update({ why_text: why }).eq("id", inserted.id);
      if (!cancelled) setCard((c) => (c && c.rowId === inserted.id ? { ...c, why } : c));
    })().catch(() => {
      /* The card is a gift, not a gate: any failure leaves the Quest Board as it was. */
    });

    return () => {
      cancelled = true;
      ran.current = false;
    };
    // The pick runs once per mounted sheet; later changes of the language do not re-pick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, userId, profileId]);

  const resolve = useCallback(
    async (status: "taken" | "later") => {
      if (!card) return;
      setBusy(true);
      await table().update({ status, resolved_at: new Date().toISOString() }).eq("id", card.rowId);
      setBusy(false);
      setCard(null);
    },
    [card],
  );

  return { card, busy, take: () => resolve("taken"), later: () => resolve("later") };
}
