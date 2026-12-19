/**
 * Orders (docs/templates/forum.md, «Voting, Reddit-style, phased»).
 *  - Threads, "best": score = ups − downs, ties by newer (forum.md V1 «Top»).
 *  - Replies, "best": Wilson score lower bound, z = 1.96 (forum.md «Best», Evan Miller).
 *  - "newest": newest first, for both.
 * Hot is deferred (Sasha 2026-12-18 23:34 MST) and not built.
 */
export type Order = "best" | "newest";

export interface Ranked {
  createdAt: string;
  up: number;
  down: number;
  score: number;
}

export const parseOrder = (v: string | null | undefined): Order => (v === "newest" ? "newest" : "best");

/** Wilson score lower bound; 0 when nobody voted. */
export function wilson(up: number, down: number, z = 1.96): number {
  const n = up + down;
  if (n === 0) return 0;
  const p = up / n;
  const z2 = z * z;
  return (p + z2 / (2 * n) - z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n)) / (1 + z2 / n);
}

const newer = (a: Ranked, b: Ranked) => (a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0);

export function sortThreads<T extends Ranked>(items: T[], order: Order): T[] {
  const out = [...items];
  return order === "newest" ? out.sort(newer) : out.sort((a, b) => b.score - a.score || newer(a, b));
}

export function sortReplies<T extends Ranked>(items: T[], order: Order): T[] {
  const out = [...items];
  return order === "newest"
    ? out.sort(newer)
    : out.sort((a, b) => wilson(b.up, b.down) - wilson(a.up, a.down) || b.score - a.score || newer(a, b));
}
