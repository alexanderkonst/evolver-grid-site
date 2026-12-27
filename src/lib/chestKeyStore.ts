// Row 35 (#960): the chest's two answers live on the device first. The backend table
// (chest_keys) may be missing or unreachable; the player still answers, and the answers
// are sent when the backend answers.
export type ChestAnswers = { self: number; ai: number; answered_at: string };
export type StoredAnswers = ChestAnswers & { synced: boolean };

const KEY = "chest_key_answers";
const valid = (n: unknown) => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= 7;

export function readLocal(): StoredAnswers | null {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    if (!raw || !valid(raw.self) || !valid(raw.ai) || Number.isNaN(Date.parse(raw.answered_at))) return null;
    return { self: raw.self, ai: raw.ai, answered_at: raw.answered_at, synced: raw.synced === true };
  } catch {
    return null;
  }
}

export function writeLocal(answers: ChestAnswers, synced: boolean) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...answers, synced }));
  } catch {
    // Storage full or blocked: the in-memory answers still route the player.
  }
}

/** Log out: the answers belong to the signed-in player, never to the next visitor of this device. */
export function clearLocal() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: nothing was stored.
  }
}

/** Flags the stored answers as sent, only if they are still the answers that were sent. */
export function markSynced(answeredAt: string) {
  const stored = readLocal();
  if (stored && stored.answered_at === answeredAt) writeLocal(stored, true);
}

/** True when `a` was answered after `b`; a missing side never wins. */
export function newerThan(a: Pick<ChestAnswers, "answered_at"> | null, b: Pick<ChestAnswers, "answered_at"> | null) {
  if (!a) return false;
  if (!b) return true;
  return Date.parse(a.answered_at) > Date.parse(b.answered_at);
}
