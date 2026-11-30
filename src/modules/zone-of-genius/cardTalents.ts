/**
 * #631 fix 9: the three talents on the reveal card keep the player's own words.
 * A line is shortened only by cutting words out of the long form, never by writing new words.
 *
 * The AI also returns a «compact» form per talent. It is used only when it is a cut of the long
 * form (every word comes from it, in order). When it brought new words, the long form is cut.
 */

type TalentSource = {
  top_three_talents?: string[];
  top_three_talents_compact?: string[];
} | null | undefined;

/** The longest a card line gets, in words. */
export const CARD_TALENT_MAX_WORDS = 7;
/** A line this short is kept whole. */
const KEEP_WHOLE_WORDS = 6;

/** Small words a cut must not end on («Helping people find the»). */
const DANGLING = new Set(["the", "a", "an", "of", "to", "and", "or", "with", "for", "in", "on", "by", "that", "who", "my", "their", "your", "our", "into", "from", "as", "at"]);

const wordsOf = (text: string): string[] => text.trim().split(/\s+/).filter(Boolean);
const bare = (word: string): string => word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
const trimMarks = (text: string): string => text.replace(/[\s.,;:!?…—–-]+$/u, "").trim();

/** True when every word of `short` is in `long`, in the same order: a cut, nothing rewritten. */
export const isCutOf = (short: string, long: string): boolean => {
  const src = wordsOf(long).map(bare);
  let from = 0;
  for (const w of wordsOf(short).map(bare).filter(Boolean)) {
    const at = src.indexOf(w, from);
    if (at < 0) return false;
    from = at + 1;
  }
  return true;
};

/** Shorten one talent by cutting: at its first clause break if the head is short enough, else at the word limit. */
export const cutTalent = (long: string): string => {
  const text = trimMarks(long.replace(/\s+/g, " "));
  const words = wordsOf(text);
  if (words.length <= KEEP_WHOLE_WORDS) return text;

  const clause = text.search(/[,;:]|\s[—–-]\s|—|–/u);
  if (clause > 0) {
    const head = trimMarks(text.slice(0, clause));
    const n = wordsOf(head).length;
    if (n >= 2 && n <= CARD_TALENT_MAX_WORDS) return head;
  }

  let cut = words.slice(0, CARD_TALENT_MAX_WORDS);
  while (cut.length > 2 && DANGLING.has(bare(cut[cut.length - 1]))) cut = cut.slice(0, -1);
  return trimMarks(cut.join(" "));
};

const clean = (list: string[] | undefined): string[] =>
  (list ?? []).map((s) => (typeof s === "string" ? s.trim() : "")).filter(Boolean);

/** The three lines for the reveal card, or undefined when the reading has none. */
export const cardTalents = (profile: TalentSource): string[] | undefined => {
  if (!profile) return undefined;
  const long = clean(profile.top_three_talents);
  const compact = clean(profile.top_three_talents_compact);
  if (long.length === 0) return compact.length > 0 ? compact.slice(0, 3) : undefined;
  const lines = long.slice(0, 3).map((l, i) => (compact[i] && isCutOf(compact[i], l) ? compact[i] : cutTalent(l)));
  return lines.length > 0 ? lines : undefined;
};
