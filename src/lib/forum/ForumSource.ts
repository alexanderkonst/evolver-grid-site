/**
 * ForumSource: the one swap point between the forum UI and its storage (issue #714).
 *
 * Form follows the forum etalon (docs/templates/forum.md) and its synthesis
 * (docs/core/synthesis/forum-integral-synthesis-2026-12.md):
 *   FP1 room per thing: a board belongs to one module (or is the Leadership Circle);
 *   FP2 thread: titled first post, replies flat in time order, each post has a permalink;
 *   FP3 read first, read all: newest activity on top, readable without an account;
 *   FP9 calm surface: no scores, likes or votes.
 *
 * Decision (Sasha, 2026-12-19, issue #714): order is Newest only in v1, no Top and no votes
 * (FP9 + the no-XP rule). So there is no `score` and no order parameter here.
 *
 * Phase A: StaticForumSource (src/lib/forum/StaticForumSource.ts), read-only, no DB.
 * Phase B (waits on Sasha's yes, do not build here): SupabaseForumSource implements the same
 * interface and adds createThread, reply, join, saveLeadChoice; swapped in ForumSourceProvider.
 */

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

export interface ForumThread {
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

export interface ForumReply {
  id: string;
  threadId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface ForumSource {
  listBoards(): Promise<ForumBoard[]>;
  getBoard(slug: string): Promise<ForumBoard | null>;
  /** Threads of one board, newest activity first. */
  listThreads(boardSlug: string): Promise<ForumThread[]>;
  /** The thread and its replies in time order (flat), or null if unknown. */
  getThread(id: string): Promise<{ thread: ForumThread; replies: ForumReply[] } | null>;
  // Phase B adds: createThread, reply, join, saveLeadChoice
}
