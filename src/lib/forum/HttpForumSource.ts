import {
  ForumError,
  type ForumBoard,
  type ForumCapabilities,
  type ForumReply,
  type ForumSource,
  type ForumThread,
  type VoteResult,
} from "./ForumSource";

/**
 * Phase B forum storage (issue #714): the forum Worker in workers/forum (Cloudflare Workers + KV,
 * Sasha 2026-12-19 00:56 MST). Same ForumSource interface as the static source, so the UI does not change.
 *
 * - Board names and facets come from the static source (they are site data); the API adds
 *   thread counts and last activity.
 * - Capabilities turn on after the first answer from the API. If the API cannot be reached the
 *   source falls back to the static data and stays read-only (controls show «Opens soon»).
 * - Voter identity: the signed token from the API, kept in localStorage and sent as X-Forum-Voter.
 */

export const VOTER_STORAGE_KEY = "etalon-forum-voter";

interface Options {
  fetch?: typeof fetch;
  storage?: Pick<Storage, "getItem" | "setItem"> | null;
}

function defaultStorage(): Pick<Storage, "getItem" | "setItem"> | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function createHttpForumSource(baseUrl: string, fallback: ForumSource, opts: Options = {}): ForumSource {
  const base = baseUrl.replace(/\/+$/, "");
  const doFetch = opts.fetch ?? ((...a: Parameters<typeof fetch>) => fetch(...a));
  const storage = opts.storage === undefined ? defaultStorage() : opts.storage;
  let live: boolean | null = null;

  const token = () => {
    try {
      return storage?.getItem(VOTER_STORAGE_KEY) ?? null;
    } catch {
      return null;
    }
  };
  const keepToken = (body: { token?: unknown }) => {
    if (typeof body?.token === "string") {
      try {
        storage?.setItem(VOTER_STORAGE_KEY, body.token);
      } catch {
        /* private mode: votes still work for this page view */
      }
    }
  };
  const headers = (json: boolean): Record<string, string> => {
    const h: Record<string, string> = {};
    if (json) h["Content-Type"] = "application/json";
    const t = token();
    if (t) h["X-Forum-Voter"] = t;
    return h;
  };

  /** GET; null on 404; throws "network" when the API cannot be reached. */
  async function read<T>(params: Record<string, string>): Promise<T | null> {
    let res: Response;
    try {
      res = await doFetch(`${base}/?${new URLSearchParams(params).toString()}`, { headers: headers(false) });
    } catch {
      live = false;
      throw new ForumError("network");
    }
    if (res.status === 404) {
      live = true;
      return null;
    }
    if (!res.ok) {
      live = false;
      throw new ForumError("network");
    }
    live = true;
    return (await res.json()) as T;
  }

  async function write<T>(op: string, body: Record<string, unknown>): Promise<T> {
    let res: Response;
    try {
      res = await doFetch(`${base}/`, { method: "POST", headers: headers(true), body: JSON.stringify({ op, ...body }) });
    } catch {
      throw new ForumError("network");
    }
    const json = (await res.json().catch(() => ({}))) as T & { error?: string; token?: string };
    keepToken(json);
    if (!res.ok) throw new ForumError(json.error ?? "network");
    return json;
  }

  async function boards(): Promise<ForumBoard[]> {
    const list = await fallback.listBoards();
    try {
      const stats = await read<{ boards: Record<string, { threadCount: number; lastActivityAt: string | null }> }>({ op: "boards" });
      return list.map((b) => {
        const s = stats?.boards?.[b.slug];
        return s ? { ...b, open: s.threadCount > 0, lastActivityAt: s.lastActivityAt } : b;
      });
    } catch {
      return list;
    }
  }

  return {
    listBoards: boards,
    async getBoard(slug) {
      return (await boards()).find((b) => b.slug === slug) ?? null;
    },
    async listThreads(boardSlug, order = "best") {
      try {
        const r = await read<{ threads: ForumThread[] }>({ op: "threads", board: boardSlug, order });
        return r?.threads ?? [];
      } catch {
        return fallback.listThreads(boardSlug, order);
      }
    },
    async getThread(id, replyOrder = "best") {
      try {
        return await read<{ thread: ForumThread; replies: ForumReply[] }>({ op: "thread", id, order: replyOrder });
      } catch {
        return fallback.getThread(id, replyOrder);
      }
    },
    capabilities(): ForumCapabilities {
      return live ? { canPost: true, canVote: true } : { canPost: false, canVote: false };
    },
    async createThread(input) {
      return (await write<{ thread: ForumThread }>("thread", input)).thread;
    },
    async reply(input) {
      return (await write<{ reply: ForumReply }>("reply", input)).reply;
    },
    async vote(input) {
      return write<VoteResult>("vote", input);
    },
    async saveLeadChoice(input) {
      const r = await write<{ circle: boolean }>("lead-choice", input);
      return { circle: Boolean(r.circle) };
    },
  };
}
