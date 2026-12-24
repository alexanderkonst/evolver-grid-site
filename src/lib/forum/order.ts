import type { Scored } from "./ForumSource";

/**
 * Client-side orders, the same rules as workers/forum/src/rank.ts (docs/templates/forum.md):
 * threads "best" = score, ties by newer; replies "best" = Wilson lower bound (z = 1.96).
 */
type Item = Scored & { createdAt: string };

export function wilson(up = 0, down = 0, z = 1.96): number {
  const n = up + down;
  if (n === 0) return 0;
  const p = up / n;
  const z2 = z * z;
  return (p + z2 / (2 * n) - z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n)) / (1 + z2 / n);
}

export const newestFirst = (a: string, b: string) => (a < b ? 1 : a > b ? -1 : 0);
const newer = (a: Item, b: Item) => newestFirst(a.createdAt, b.createdAt);

export const byBestThread = (a: Item, b: Item) => (b.score ?? 0) - (a.score ?? 0) || newer(a, b);
export const byBestReply = (a: Item, b: Item) =>
  wilson(b.up, b.down) - wilson(a.up, a.down) || (b.score ?? 0) - (a.score ?? 0) || newer(a, b);
