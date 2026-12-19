import type { ForumReply, ForumThread } from "@/lib/forum/ForumSource";

/**
 * Forum history for Phase A (issue #714): empty. Read-only; nothing is posted from the site.
 * Phase B moves threads and replies to the database behind the same ForumSource.
 */
export const forumThreads: ForumThread[] = [];
export const forumReplies: ForumReply[] = [];
