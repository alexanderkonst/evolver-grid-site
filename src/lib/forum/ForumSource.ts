/**
 * ForumSource: the one swap point between the forum UI and its storage (issue #714).
 *
 * Form follows the forum etalon (docs/templates/forum.md) and its synthesis
 * (docs/core/synthesis/forum-integral-synthesis-2026-12.md):
 *   FP1 room per thing: a board belongs to one module (or is the Leadership Circle);
 *   FP2 thread: titled first post, replies flat in time order, each post has a permalink;
 *   FP3 read first, read all: newest activity on top, readable without an account;
 *   FP9 calm surface: no leaderboards, no feed (Phase A also showed no scores).
 *
 * Decision (Sasha, 2026-12-19, issue #714): order is Newest only in v1, no Top and no votes
 * (FP9 + the no-XP rule). So there is no `score` and no order parameter here.
 *
 * Phase A: StaticForumSource (src/lib/forum/StaticForumSource.ts), read-only, no DB.
 *
 * Phase B (Sasha 2026-12-18 23:13 MST: writing open to everyone, Reddit-style voting; storage on
 * Cloudflare Workers + KV, Sasha 2026-12-19 00:56 MST): HttpForumSource talks to workers/forum and
 * is swapped in by useForumSource when VITE_FORUM_API is set. This replaces the «no votes» line
 * above (forum.md 0.2.0+: FP9 keeps one score per item, FP10 Vote). Orders: "best" (threads:
 * score, ties by newer; replies: Wilson lower bound) and "newest". Hot is deferred (23:34 MST).
 * Fields added in Phase B are optional, so Phase A data stays valid (add, never break).
 */

export type ThreadOrder = "best" | "newest";
export type ReplyOrder = "best" | "newest";
export type VoteValue = -1 | 0 | 1;

/** What the current source can do. The static source can do neither; the UI shows «Opens soon». */
export interface ForumCapabilities {
  canPost: boolean;
  canVote: boolean;
}

export interface Scored {
  /** ups − downs (counted votes only). */
  score?: number;
  up?: number;
  down?: number;
  /** The viewer's own vote, when the source knows the viewer. */
  myVote?: VoteValue;
  /** Who invited the author, when the post carried a valid invite (FP5, optional). */
  invitedBy?: string;
}

export interface VoteResult {
  score: number;
  up: number;
  down: number;
  myVote: VoteValue;
}

/** A write failed; `code` is the API's error word (rate-limit, circle, too-long, empty, network, …). */
export class ForumError extends Error {
  constructor(public code: string) {
    super(code);
    this.name = "ForumError";
  }
}

export interface ForumBoard {
  slug: string;
  /** null for the Leadership Circle. */
  moduleId: string | null;
  name: string;
  /** One line on what the module is (FP1: the room shows the thing it belongs to). */
  what?: string;
  /** Facet slug of the module (see src/data/etalonFacets.ts). */
  facet?: string;
  /** A board opens with its first members; until then it shows the empty state. */
  open: boolean;
  /** ISO date of the newest post on the board, or null when it has none. */
  lastActivityAt: string | null;
}

export interface ForumThread extends Scored {
  id: string;
  boardSlug: string;
  title: string;
  author: string;
  text: string;
  createdAt: string;
  replyCount: number;
  /** ISO date of the newest post in the thread (the first post or its last reply). */
  lastActivityAt: string;
}

export interface ForumReply extends Scored {
  id: string;
  threadId: string;
  /** Flat thread (FP2): kept for later, the UI does not nest. */
  parentId?: string | null;
  author: string;
  text: string;
  createdAt: string;
}

export interface ForumSource {
  listBoards(): Promise<ForumBoard[]>;
  getBoard(slug: string): Promise<ForumBoard | null>;
  /** Threads of one board. No order: newest activity first (Phase A). */
  listThreads(boardSlug: string, order?: ThreadOrder): Promise<ForumThread[]>;
  /** The thread and its replies (flat). No order: time order. Null if unknown. */
  getThread(id: string, replyOrder?: ReplyOrder): Promise<{ thread: ForumThread; replies: ForumReply[] } | null>;
  capabilities(): ForumCapabilities;
  /** Writes reject with ForumError when the source cannot write. `website` is the honeypot (leave empty). */
  createThread(input: { board: string; title: string; text: string; name: string; invite?: string; website?: string }): Promise<ForumThread>;
  reply(input: { threadId: string; parentId?: string | null; text: string; name: string; invite?: string; website?: string }): Promise<ForumReply>;
  vote(input: { itemId: string; value: VoteValue }): Promise<VoteResult>;
  /** /etalon/lead: stores the choice; `circle` = posting in the Leadership Circle is open to this visitor. */
  saveLeadChoice(input: { moduleId: string; leadWhole: boolean; name: string; contact?: string; website?: string }): Promise<{ circle: boolean }>;
}
