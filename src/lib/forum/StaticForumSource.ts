import { ALL_MODULES } from "@/data/etalonFacets";
import { LEADERSHIP_CIRCLE_BOARD, forumBoards } from "@/data/forumBoards";
import { forumReplies, forumThreads } from "@/data/forumThreads";
import { ForumError, type ForumBoard, type ForumReply, type ForumSource, type ForumThread } from "./ForumSource";
import { byBestReply, byBestThread } from "./order";

const newestFirst = (a: string, b: string) => (a < b ? 1 : a > b ? -1 : 0);

/**
 * Phase A forum storage: static files, read-only (issue #714). Only this file and
 * ForumSourceProvider know the static data exists; the UI asks useForumSource().
 */
export function createStaticForumSource(
  threads: ForumThread[] = forumThreads,
  replies: ForumReply[] = forumReplies,
): ForumSource {
  const threadsWithActivity = threads.map((t) => {
    const own = replies.filter((r) => r.threadId === t.id);
    const last = own.reduce((acc, r) => (r.createdAt > acc ? r.createdAt : acc), t.createdAt);
    return { ...t, replyCount: own.length, lastActivityAt: last };
  });

  const boardActivity = (slug: string): string | null =>
    threadsWithActivity
      .filter((t) => t.boardSlug === slug)
      .reduce<string | null>((acc, t) => (acc === null || t.lastActivityAt > acc ? t.lastActivityAt : acc), null);

  const boards: ForumBoard[] = [
    {
      slug: LEADERSHIP_CIRCLE_BOARD,
      moduleId: null,
      name: "Leadership Circle",
      open: boardActivity(LEADERSHIP_CIRCLE_BOARD) !== null,
      lastActivityAt: boardActivity(LEADERSHIP_CIRCLE_BOARD),
    },
    ...ALL_MODULES.filter(({ module }) => forumBoards[module.id]).map(({ module, facet }) => {
      const slug = forumBoards[module.id];
      const last = boardActivity(slug);
      return {
        slug,
        moduleId: module.id,
        name: module.name,
        what: module.what,
        facet: facet.slug,
        open: last !== null,
        lastActivityAt: last,
      };
    }),
  ];

  return {
    async listBoards() {
      return boards;
    },
    async getBoard(slug) {
      return boards.find((b) => b.slug === slug) ?? null;
    },
    async listThreads(boardSlug, order) {
      const own = threadsWithActivity.filter((t) => t.boardSlug === boardSlug);
      return order === "best"
        ? own.sort(byBestThread)
        : own.sort((a, b) => newestFirst(a.lastActivityAt, b.lastActivityAt));
    },
    async getThread(id, replyOrder) {
      const thread = threadsWithActivity.find((t) => t.id === id);
      if (!thread) return null;
      const own = replies.filter((r) => r.threadId === id);
      if (replyOrder === "best") own.sort(byBestReply);
      else if (replyOrder === "newest") own.sort((a, b) => newestFirst(a.createdAt, b.createdAt));
      else own.sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0));
      return { thread, replies: own };
    },
    // Read-only: the UI shows the composer and ▲/▼ disabled with «Opens soon».
    capabilities() {
      return { canPost: false, canVote: false };
    },
    async createThread() {
      throw new ForumError("read-only");
    },
    async reply() {
      throw new ForumError("read-only");
    },
    async vote() {
      throw new ForumError("read-only");
    },
    async saveLeadChoice() {
      throw new ForumError("read-only");
    },
  };
}

export const staticForumSource = createStaticForumSource();
