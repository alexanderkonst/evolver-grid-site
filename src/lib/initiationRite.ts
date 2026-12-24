import { RITE_IDS, RITES, riteStepId, type RiteBeat, type RiteId } from "@/data/initiationRites";
import type { LineNodeId } from "@/lib/uniquenessLine";

/**
 * Where a player is in one rite (roadmap 4.2). Pure and synchronous: the caller passes the rows it read.
 *
 *   door      Вход: one question, one field. An empty answer is allowed: it writes no row, the player moves on.
 *   threshold Порог: one act in life. «Сделано» writes the act with today's date.
 *   return    Возвращение: «Теперь я могу…». The sentence is saved as the shift on the Uniqueness line.
 *   done      the sentence is on the line; the screen shows it and one next door.
 *
 * A beat that was left («Не сейчас») is where the player finds the rite next time: the door stays where it was.
 */

export type RiteStage = "door" | "threshold" | "return" | "done";

/** One saved beat: the words and when they were saved. */
export interface RiteMark {
  text: string;
  at: string;
}

export type RiteMarks = Partial<Record<RiteBeat, RiteMark>>;

/** A row as `module_choices` returns it (only the columns the rite reads). */
export interface RiteRow {
  step_id: string;
  choice_text: string;
  created_at: string;
}

/** The marks of one rite, from the player's rows (any rows: the others are ignored). */
export function marksFrom(rite: RiteId, rows: readonly RiteRow[]): RiteMarks {
  const out: RiteMarks = {};
  // Plans are append-only. The hook reads newest first.
  const plan = rows.find((r) => r.step_id.startsWith(riteStepId(rite, "plan") + "-"));
  if (plan) out.plan = { text: plan.choice_text, at: plan.created_at };
  for (const beat of ["door", "act", "return"] as const) {
    const row = rows.find((r) => r.step_id === riteStepId(rite, beat));
    if (row) out[beat] = { text: row.choice_text, at: row.created_at };
  }
  return out;
}

/**
 * The stage. `entered` is true once the player passed the door in this browser without words
 * (an empty answer writes nothing, but the player has stepped through).
 */
export function riteStage(marks: RiteMarks, entered = false): RiteStage {
  if (marks.return) return "done";
  if (marks.act) return "return";
  if (marks.door || marks.plan || entered) return "threshold";
  return "door";
}

export const RITE_TEXT_MAX = 280;

/** One sentence as it is saved: spaces folded, trimmed, ≤ 280 characters (the table's limit). Null when empty. */
export function cleanRiteText(raw: string): string | null {
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text) return null;
  return text.length > RITE_TEXT_MAX ? text.slice(0, RITE_TEXT_MAX).trimEnd() : text;
}

/**
 * The return sentence as the player wrote it after the stem «Теперь я могу…». The stem is shown on the
 * screen, so a player who types it again («Теперь я могу говорить…») does not get it twice on the line.
 */
export function returnSentence(raw: string): string | null {
  const text = cleanRiteText(raw);
  if (!text) return null;
  const stripped = text.replace(/^(теперь я могу|now i can|ahora puedo)[\s.…,:]*/i, "").trim();
  return stripped ? cleanRiteText(stripped) : null;
}

/** A shift on the line: the player's own «Теперь я могу…» sentence and its date. */
export type LineShift = RiteMark;
export type LineShifts = Partial<Record<LineNodeId, LineShift>>;

/** The return step ids of every rite: what the character sheet reads for the line. */
export const RITE_RETURN_STEP_IDS: readonly string[] = RITE_IDS.map((id) => riteStepId(id, "return"));

/** Every rite's return sentence, keyed by the line node it lands on. */
export function lineShiftsFrom(rows: readonly RiteRow[]): LineShifts {
  const out: LineShifts = {};
  for (const id of RITE_IDS) {
    const mark = marksFrom(id, rows).return;
    if (mark) out[RITES[id].node] = mark;
  }
  return out;
}
