/**
 * Forum API (issue #714, Phase B). A plain fetch(Request) → Response handler; storage comes in
 * through ForumStore (store.ts), so nothing here depends on the host.
 *
 * Rules from docs/templates/forum.md 0.2.3:
 *  - FP3 read all: every GET is open, no account.
 *  - FP4 / Sasha 23:13 MST: anyone posts, replies and votes; a new voter's votes are stored but
 *    count only after a first post or 24 h from the token.
 *  - FP5: an invite code is optional; when valid, «invited by» is recorded; nobody is refused for lacking one.
 *  - FP7: hide and void-votes are admin acts, each one appended to the public modlog with its reason.
 *  - FP9: one score per item; no per-person totals, no feed, no notifications.
 *  - FP10 / V1: up/down, one vote per voter per item, replace or remove, no self-votes.
 *  - Guards: rate limits per token and per IP (posts 5 / 10 min, votes 60 / hour), honeypot field,
 *    plain text with length limits.
 * Leadership Circle: whoever ticks «lead the whole module» in /etalon/lead enters it
 * (Sasha 2026-12-18 22:16 MST: «Кто отметит, в лидершип circle чат входит»); reading stays open to all.
 */
import { LEADERSHIP_CIRCLE_BOARD, forumBoards } from "../../../src/data/forumBoards";
import { type Order, parseOrder, sortReplies, sortThreads } from "./rank";
import type { ForumStore } from "./store";
import { hashIp, issueToken, randomId, safeEqual, verifyToken, type VoterToken } from "./token";

export const LIMITS = {
  title: 140,
  text: 4000,
  name: 60,
  contact: 200,
  reason: 300,
  post: { max: 5, windowMs: 10 * 60_000 },
  vote: { max: 60, windowMs: 60 * 60_000 },
  lead: { max: 5, windowMs: 10 * 60_000 },
  newVoterMs: 24 * 60 * 60_000,
  /** How many earlier votes a first post turns on at once; older ones count after 24 h anyway. */
  promoteCap: 50,
} as const;

const ALLOWED_ORIGINS = new Set([
  "https://findyourtoptalent.com",
  "https://www.findyourtoptalent.com",
  "https://evolver-grid-site.vercel.app",
]);
const LOVABLE = /^https:\/\/[a-z0-9-]+\.lovable\.app$/;
const LOCALHOST = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const THREAD_ID = /^t[0-9a-f]{12}$/;
const ITEM_ID = /^t[0-9a-f]{12}(-[0-9a-f]{8})?$/;
const VOTER_ID = /^[0-9a-f]{32}$/;

export interface ForumDeps {
  store: ForumStore;
  signingKey: string;
  adminKey: string;
  now?: () => number;
  allowLocalhost?: boolean;
}

// ─── stored shapes ───────────────────────────────────────────────────────────

interface PostRecord {
  id: string;
  author: string;
  text: string;
  createdAt: string;
  up: number;
  down: number;
  score: number;
  /** Author's voter id. Never sent out. */
  voter: string;
  invitedBy?: string;
  hidden?: { at: string; reason: string };
  /** When a stored-but-not-yet-counted vote on this item starts to count (ms), or null. */
  nextAt?: number | null;
}
interface ThreadRecord extends PostRecord {
  boardSlug: string;
  title: string;
}
interface ReplyRecord extends PostRecord {
  threadId: string;
  parentId: string | null;
}
interface ThreadDoc {
  thread: ThreadRecord;
  replies: ReplyRecord[];
}
interface ThreadSummary {
  id: string;
  title: string;
  author: string;
  createdAt: string;
  lastActivityAt: string;
  replyCount: number;
  up: number;
  down: number;
  score: number;
  invitedBy?: string;
  hidden?: boolean;
  nextAt?: number | null;
}
interface VoteEntry {
  v: 1 | -1;
  /** The vote counts from this time on (0 = at once). */
  from: number;
}
type VotesDoc = Record<string, VoteEntry>;
interface VoterRecord {
  issuedAt: number;
  firstPostAt?: number;
  votes: Record<string, 1 | -1>;
  recent: { post?: number[]; vote?: number[] };
  circle?: boolean;
  voided?: { at: string; reason: string };
}
interface IpRecord {
  post?: number[];
  vote?: number[];
  lead?: number[];
}
interface Invite {
  by: string;
  createdAt: string;
  revoked?: boolean;
}
export interface ModlogEntry {
  at: string;
  action: "hide" | "void-votes" | "circle-remove";
  target: string;
  reason: string;
}
type BoardsDoc = Record<string, { threadCount: number; lastActivityAt: string | null }>;

const K = {
  boards: "boards",
  board: (slug: string) => `board/${slug}`,
  thread: (id: string) => `thread/${id}`,
  votes: (itemId: string) => `votes/${itemId}`,
  voter: (id: string) => `voter/${id}`,
  ip: (hash: string) => `ip/${hash}`,
  invites: "invites",
  modlog: "modlog",
  lead: (moduleId: string, id: string) => `lead/${moduleId}/${id}`,
};

// ─── helpers ─────────────────────────────────────────────────────────────────

class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(code);
  }
}

export function boardSlugs(): Set<string> {
  return new Set([LEADERSHIP_CIRCLE_BOARD, ...Object.values(forumBoards)]);
}

export function allowedOrigin(origin: string | null, allowLocalhost = false): boolean {
  if (!origin) return false;
  return ALLOWED_ORIGINS.has(origin) || LOVABLE.test(origin) || (allowLocalhost && LOCALHOST.test(origin));
}

/** Plain text: no control characters, no HTML tags, normalised newlines. */
export function cleanText(raw: unknown, max: number, { multiline = true, required = true } = {}): string {
  if (raw === undefined || raw === null) raw = "";
  if (typeof raw !== "string") throw new HttpError(400, "bad-input");
  let s = raw.replace(/\r\n?/g, "\n");
  // eslint-disable-next-line no-control-regex
  s = s.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "");
  s = s.replace(/<\/?[a-z!][^>]*>/gi, "");
  s = multiline ? s.replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  s = s.trim();
  if (required && !s) throw new HttpError(400, "empty");
  if (s.length > max) throw new HttpError(400, "too-long");
  return s;
}

const iso = (ms: number) => new Date(ms).toISOString();

function within(times: number[] | undefined, now: number, windowMs: number): number[] {
  return (times ?? []).filter((t) => now - t < windowMs);
}

function counts(voter: VoterRecord | null, token: VoterToken, now: number): boolean {
  return Boolean(voter?.firstPostAt) || now - token.issuedAt >= LIMITS.newVoterMs;
}

function tally(votes: VotesDoc, now: number): { up: number; down: number; score: number; nextAt: number | null } {
  let up = 0;
  let down = 0;
  let nextAt: number | null = null;
  for (const e of Object.values(votes)) {
    if (e.from <= now) {
      if (e.v === 1) up++;
      else down++;
    } else if (nextAt === null || e.from < nextAt) nextAt = e.from;
  }
  return { up, down, score: up - down, nextAt };
}

function findItem(doc: ThreadDoc, itemId: string): PostRecord | undefined {
  return doc.thread.id === itemId ? doc.thread : doc.replies.find((r) => r.id === itemId);
}

function summarize(doc: ThreadDoc): ThreadSummary {
  const t = doc.thread;
  const visible = doc.replies.filter((r) => !r.hidden);
  const last = visible.reduce((acc, r) => (r.createdAt > acc ? r.createdAt : acc), t.createdAt);
  return {
    id: t.id,
    title: t.title,
    author: t.author,
    createdAt: t.createdAt,
    lastActivityAt: last,
    replyCount: visible.length,
    up: t.up,
    down: t.down,
    score: t.score,
    invitedBy: t.invitedBy,
    hidden: t.hidden ? true : undefined,
    nextAt: t.nextAt ?? null,
  };
}

function publicThread(s: ThreadSummary, t: ThreadRecord | null, boardSlug: string, myVote?: number) {
  return {
    id: s.id,
    boardSlug,
    title: s.title,
    author: s.author,
    text: t?.text ?? "",
    createdAt: s.createdAt,
    lastActivityAt: s.lastActivityAt,
    replyCount: s.replyCount,
    up: s.up,
    down: s.down,
    score: s.score,
    ...(s.invitedBy ? { invitedBy: s.invitedBy } : {}),
    ...(myVote !== undefined ? { myVote } : {}),
  };
}

function publicReply(r: ReplyRecord, myVote?: number) {
  return {
    id: r.id,
    threadId: r.threadId,
    parentId: r.parentId,
    author: r.author,
    text: r.text,
    createdAt: r.createdAt,
    up: r.up,
    down: r.down,
    score: r.score,
    ...(r.invitedBy ? { invitedBy: r.invitedBy } : {}),
    ...(myVote !== undefined ? { myVote } : {}),
  };
}

// ─── the handler ─────────────────────────────────────────────────────────────

export async function handleForum(req: Request, deps: ForumDeps): Promise<Response> {
  const origin = req.headers.get("Origin");
  const okOrigin = allowedOrigin(origin, deps.allowLocalhost);
  const cors: Record<string, string> = { Vary: "Origin" };
  if (okOrigin && origin) {
    cors["Access-Control-Allow-Origin"] = origin;
    cors["Access-Control-Allow-Headers"] = "Content-Type, X-Forum-Voter, Authorization";
    cors["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    cors["Access-Control-Max-Age"] = "86400";
  }
  const reply = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors },
    });

  if (req.method === "OPTIONS") return new Response(null, { status: okOrigin ? 204 : 403, headers: cors });
  // A browser page from another site may not write (server-to-server calls carry no Origin).
  if (origin && !okOrigin && req.method !== "GET") return reply(403, { error: "origin" });

  try {
    const api = new ForumApi(deps, req);
    const url = new URL(req.url);
    if (req.method === "GET") return reply(200, await api.get(url));
    if (req.method === "POST") {
      let body: Record<string, unknown>;
      try {
        body = (await req.json()) as Record<string, unknown>;
      } catch {
        throw new HttpError(400, "bad-json");
      }
      if (!body || typeof body !== "object") throw new HttpError(400, "bad-json");
      const op = String(body.op ?? url.searchParams.get("op") ?? "");
      return reply(200, await api.post(op, body));
    }
    return reply(405, { error: "method" });
  } catch (e) {
    if (e instanceof HttpError) return reply(e.status, { error: e.code });
    console.error("forum: unexpected", e);
    return reply(500, { error: "server" });
  }
}

class ForumApi {
  private store: ForumStore;
  private now: number;
  private boards = boardSlugs();
  private modules = new Set(Object.keys(forumBoards));

  constructor(
    private deps: ForumDeps,
    private req: Request,
  ) {
    this.store = deps.store;
    this.now = (deps.now ?? Date.now)();
  }

  // ── reads ──

  async get(url: URL): Promise<unknown> {
    const op = url.searchParams.get("op");
    switch (op) {
      case "boards":
        return { boards: (await this.store.get<BoardsDoc>(K.boards)) ?? {} };
      case "threads":
        return this.listThreads(url.searchParams.get("board") ?? "", parseOrder(url.searchParams.get("order")));
      case "thread":
        return this.getThread(url.searchParams.get("id") ?? "", parseOrder(url.searchParams.get("order")));
      case "modlog":
        return { entries: (await this.store.get<ModlogEntry[]>(K.modlog)) ?? [] };
      case "lead-choices":
        this.requireAdmin();
        return { choices: await this.readAll(await this.store.list("lead/")) };
      case "invites":
        this.requireAdmin();
        return { invites: (await this.store.get<Record<string, Invite>>(K.invites)) ?? {} };
      default:
        throw new HttpError(400, "unknown-op");
    }
  }

  private async readAll(keys: string[]) {
    const out: unknown[] = [];
    for (const k of keys) out.push(await this.store.get(k));
    return out.filter(Boolean);
  }

  private async myVotes(): Promise<Record<string, 1 | -1> | null> {
    const token = await verifyToken(this.deps.signingKey, this.req.headers.get("X-Forum-Voter"));
    if (!token) return null;
    return (await this.store.get<VoterRecord>(K.voter(token.id)))?.votes ?? {};
  }

  private async listThreads(board: string, order: Order) {
    if (!this.boards.has(board)) throw new HttpError(404, "board");
    let index = (await this.store.get<ThreadSummary[]>(K.board(board))) ?? [];
    // Lazy recompute: a stored vote whose 24 h have passed starts to count now.
    const stale = index.filter((s) => !s.hidden && s.nextAt && s.nextAt <= this.now);
    for (const s of stale) {
      const doc = await this.store.get<ThreadDoc>(K.thread(s.id));
      if (doc && (await this.refreshDoc(doc))) await this.saveDoc(doc);
    }
    if (stale.length) index = (await this.store.get<ThreadSummary[]>(K.board(board))) ?? [];
    const mine = await this.myVotes();
    const visible = sortThreads(
      index.filter((s) => !s.hidden),
      order,
    );
    return { threads: visible.map((s) => publicThread(s, null, board, mine ? (mine[s.id] ?? 0) : undefined)) };
  }

  private async getThread(id: string, order: Order) {
    if (!THREAD_ID.test(id)) throw new HttpError(404, "thread");
    const doc = await this.store.get<ThreadDoc>(K.thread(id));
    if (!doc || doc.thread.hidden) throw new HttpError(404, "thread");
    if (await this.refreshDoc(doc)) await this.saveDoc(doc);
    const mine = await this.myVotes();
    const my = (itemId: string) => (mine ? (mine[itemId] ?? 0) : undefined);
    const replies = sortReplies(
      doc.replies.filter((r) => !r.hidden),
      order,
    );
    return {
      thread: publicThread(summarize(doc), doc.thread, doc.thread.boardSlug, my(doc.thread.id)),
      replies: replies.map((r) => publicReply(r, my(r.id))),
    };
  }

  /** Recounts items whose pending votes have started to count. True when something changed. */
  private async refreshDoc(doc: ThreadDoc): Promise<boolean> {
    let changed = false;
    for (const item of [doc.thread, ...doc.replies]) {
      if (item.nextAt && item.nextAt <= this.now) {
        const votes = (await this.store.get<VotesDoc>(K.votes(item.id))) ?? {};
        Object.assign(item, tally(votes, this.now));
        changed = true;
      }
    }
    return changed;
  }

  private async saveDoc(doc: ThreadDoc) {
    await this.store.put(K.thread(doc.thread.id), doc);
    const slug = doc.thread.boardSlug;
    const index = (await this.store.get<ThreadSummary[]>(K.board(slug))) ?? [];
    const s = summarize(doc);
    const at = index.findIndex((x) => x.id === s.id);
    if (at >= 0) index[at] = s;
    else index.push(s);
    await this.store.put(K.board(slug), index);
    const boards = (await this.store.get<BoardsDoc>(K.boards)) ?? {};
    const visible = index.filter((x) => !x.hidden);
    boards[slug] = {
      threadCount: visible.length,
      lastActivityAt: visible.reduce<string | null>((acc, x) => (acc === null || x.lastActivityAt > acc ? x.lastActivityAt : acc), null),
    };
    await this.store.put(K.boards, boards);
  }

  // ── writes ──

  async post(op: string, body: Record<string, unknown>): Promise<unknown> {
    switch (op) {
      case "token": {
        const { token } = await issueToken(this.deps.signingKey, this.now);
        return { token };
      }
      case "thread":
        return this.createThread(body);
      case "reply":
        return this.createReply(body);
      case "vote":
        return this.vote(body);
      case "lead-choice":
        return this.leadChoice(body);
      case "hide":
        this.requireAdmin();
        return this.hide(body);
      case "void-votes":
        this.requireAdmin();
        return this.voidVotes(body);
      case "circle-remove":
        this.requireAdmin();
        return this.circleRemove(body);
      case "invite-add":
        this.requireAdmin();
        return this.inviteAdd(body);
      case "invite-revoke":
        this.requireAdmin();
        return this.inviteRevoke(body);
      default:
        throw new HttpError(400, "unknown-op");
    }
  }

  private requireAdmin() {
    const key = this.deps.adminKey;
    const auth = this.req.headers.get("Authorization") ?? "";
    const given = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!key || !safeEqual(given, key)) throw new HttpError(401, "admin");
  }

  private honeypot(body: Record<string, unknown>) {
    if (typeof body.website === "string" && body.website.trim() !== "") throw new HttpError(400, "rejected");
  }

  /** The caller's voter (from the header, or a fresh token that the response hands back). */
  private async voter(): Promise<{ token: VoterToken; record: VoterRecord | null; issued?: string }> {
    const token = await verifyToken(this.deps.signingKey, this.req.headers.get("X-Forum-Voter"));
    if (token) return { token, record: await this.store.get<VoterRecord>(K.voter(token.id)) };
    const fresh = await issueToken(this.deps.signingKey, this.now);
    return { token: fresh.voter, record: null, issued: fresh.token };
  }

  private async ipKey(): Promise<string> {
    const ip = this.req.headers.get("CF-Connecting-IP") ?? this.req.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ?? "unknown";
    return K.ip(await hashIp(this.deps.signingKey, ip));
  }

  /** Checks the per-IP limit; returns the updated record to save after the write succeeds. */
  private async ipGuard(kind: keyof IpRecord): Promise<{ key: string; rec: IpRecord }> {
    const key = await this.ipKey();
    const rec = (await this.store.get<IpRecord>(key)) ?? {};
    const lim = LIMITS[kind];
    const recent = within(rec[kind], this.now, lim.windowMs);
    if (recent.length >= lim.max) throw new HttpError(429, "rate-limit");
    rec[kind] = [...recent, this.now];
    return { key, rec };
  }

  private tokenGuard(record: VoterRecord, kind: "post" | "vote") {
    const lim = LIMITS[kind];
    const recent = within(record.recent[kind], this.now, lim.windowMs);
    if (recent.length >= lim.max) throw new HttpError(429, "rate-limit");
    record.recent[kind] = [...recent, this.now];
  }

  private async invitedBy(raw: unknown): Promise<string | undefined> {
    if (typeof raw !== "string" || !raw.trim()) return undefined;
    const invites = (await this.store.get<Record<string, Invite>>(K.invites)) ?? {};
    const inv = invites[raw.trim()];
    return inv && !inv.revoked ? inv.by : undefined;
  }

  private emptyVoter(token: VoterToken): VoterRecord {
    return { issuedAt: token.issuedAt, votes: {}, recent: {} };
  }

  /** First post: votes cast while the voter was new start to count now (up to promoteCap items). */
  private async onPost(token: VoterToken, record: VoterRecord, skipThread?: string) {
    if (record.firstPostAt) return;
    const wasNew = !counts(record, token, this.now);
    record.firstPostAt = this.now;
    if (!wasNew) return;
    const items = Object.keys(record.votes).slice(-LIMITS.promoteCap);
    for (const itemId of items) {
      const votes = (await this.store.get<VotesDoc>(K.votes(itemId))) ?? {};
      const e = votes[token.id];
      if (!e || e.from <= this.now) continue;
      e.from = this.now;
      await this.store.put(K.votes(itemId), votes);
      const threadId = itemId.split("-")[0];
      if (threadId === skipThread) continue;
      const doc = await this.store.get<ThreadDoc>(K.thread(threadId));
      const item = doc && findItem(doc, itemId);
      if (doc && item) {
        Object.assign(item, tally(votes, this.now));
        await this.saveDoc(doc);
      }
    }
  }

  private async createThread(body: Record<string, unknown>) {
    this.honeypot(body);
    const board = String(body.board ?? "");
    if (!this.boards.has(board)) throw new HttpError(404, "board");
    const title = cleanText(body.title, LIMITS.title, { multiline: false });
    const text = cleanText(body.text, LIMITS.text);
    const name = cleanText(body.name, LIMITS.name, { multiline: false });
    const { token, record: existing, issued } = await this.voter();
    const record = existing ?? this.emptyVoter(token);
    if (board === LEADERSHIP_CIRCLE_BOARD && !record.circle) throw new HttpError(403, "circle");
    this.tokenGuard(record, "post");
    const ip = await this.ipGuard("post");
    const invitedBy = await this.invitedBy(body.invite);

    const id = `t${randomId(6)}`;
    const thread: ThreadRecord = {
      id,
      boardSlug: board,
      title,
      text,
      author: name,
      createdAt: iso(this.now),
      up: 0,
      down: 0,
      score: 0,
      voter: token.id,
      nextAt: null,
      ...(invitedBy ? { invitedBy } : {}),
    };
    const doc: ThreadDoc = { thread, replies: [] };
    await this.saveDoc(doc);
    await this.onPost(token, record, id);
    await this.store.put(K.voter(token.id), record);
    await this.store.put(ip.key, ip.rec, { ttlSeconds: 3600 });
    return { thread: publicThread(summarize(doc), thread, board, 0), ...(issued ? { token: issued } : {}) };
  }

  private async createReply(body: Record<string, unknown>) {
    this.honeypot(body);
    const threadId = String(body.threadId ?? "");
    if (!THREAD_ID.test(threadId)) throw new HttpError(404, "thread");
    const text = cleanText(body.text, LIMITS.text);
    const name = cleanText(body.name, LIMITS.name, { multiline: false });
    const { token, record: existing, issued } = await this.voter();
    const record = existing ?? this.emptyVoter(token);
    const doc = await this.store.get<ThreadDoc>(K.thread(threadId));
    if (!doc || doc.thread.hidden) throw new HttpError(404, "thread");
    if (doc.thread.boardSlug === LEADERSHIP_CIRCLE_BOARD && !record.circle) throw new HttpError(403, "circle");
    const parentId = body.parentId ? String(body.parentId) : null;
    if (parentId && !findItem(doc, parentId)) throw new HttpError(400, "parent");
    this.tokenGuard(record, "post");
    const ip = await this.ipGuard("post");
    const invitedBy = await this.invitedBy(body.invite);

    const r: ReplyRecord = {
      id: `${threadId}-${randomId(4)}`,
      threadId,
      parentId,
      author: name,
      text,
      createdAt: iso(this.now),
      up: 0,
      down: 0,
      score: 0,
      voter: token.id,
      nextAt: null,
      ...(invitedBy ? { invitedBy } : {}),
    };
    doc.replies.push(r);
    await this.onPost(token, record, threadId);
    // Votes this voter cast in this same thread while new: recount them here, in one save.
    for (const item of [doc.thread, ...doc.replies]) {
      if (record.votes[item.id] !== undefined) {
        Object.assign(item, tally((await this.store.get<VotesDoc>(K.votes(item.id))) ?? {}, this.now));
      }
    }
    await this.saveDoc(doc);
    await this.store.put(K.voter(token.id), record);
    await this.store.put(ip.key, ip.rec, { ttlSeconds: 3600 });
    return { reply: publicReply(r, 0), ...(issued ? { token: issued } : {}) };
  }

  private async vote(body: Record<string, unknown>) {
    const itemId = String(body.itemId ?? "");
    const value = Number(body.value);
    if (!ITEM_ID.test(itemId)) throw new HttpError(404, "item");
    if (value !== 1 && value !== -1 && value !== 0) throw new HttpError(400, "value");
    const { token, record: existing, issued } = await this.voter();
    const record = existing ?? this.emptyVoter(token);
    if (record.voided) throw new HttpError(403, "voided");
    const doc = await this.store.get<ThreadDoc>(K.thread(itemId.split("-")[0]));
    const item = doc && findItem(doc, itemId);
    if (!doc || !item || item.hidden || doc.thread.hidden) throw new HttpError(404, "item");
    if (item.voter === token.id) throw new HttpError(403, "own-item");
    this.tokenGuard(record, "vote");
    const ip = await this.ipGuard("vote");

    const votes = (await this.store.get<VotesDoc>(K.votes(itemId))) ?? {};
    if (value === 0) {
      delete votes[token.id];
      delete record.votes[itemId];
    } else {
      const from = counts(record, token, this.now) ? 0 : token.issuedAt + LIMITS.newVoterMs;
      votes[token.id] = { v: value as 1 | -1, from };
      record.votes[itemId] = value as 1 | -1;
    }
    Object.assign(item, tally(votes, this.now));
    await this.store.put(K.votes(itemId), votes);
    await this.saveDoc(doc);
    await this.store.put(K.voter(token.id), record);
    await this.store.put(ip.key, ip.rec, { ttlSeconds: 3600 });
    return { score: item.score, up: item.up, down: item.down, myVote: value, ...(issued ? { token: issued } : {}) };
  }

  private async leadChoice(body: Record<string, unknown>) {
    this.honeypot(body);
    const moduleId = String(body.moduleId ?? "");
    if (!this.modules.has(moduleId)) throw new HttpError(404, "module");
    const leadWhole = body.leadWhole === true;
    const name = cleanText(body.name, LIMITS.name, { multiline: false });
    const contact = cleanText(body.contact, LIMITS.contact, { multiline: false, required: false });
    const ip = await this.ipGuard("lead");
    const { token, record: existing, issued } = await this.voter();
    const id = `${this.now}-${randomId(4)}`;
    await this.store.put(K.lead(moduleId, id), {
      id,
      moduleId,
      leadWhole,
      name,
      contact,
      voterId: token.id,
      createdAt: iso(this.now),
    });
    if (leadWhole) {
      const record = existing ?? this.emptyVoter(token);
      record.circle = true;
      await this.store.put(K.voter(token.id), record);
    }
    await this.store.put(ip.key, ip.rec, { ttlSeconds: 3600 });
    return { ok: true, circle: leadWhole || Boolean(existing?.circle), ...(issued ? { token: issued } : {}) };
  }

  // ── admin (FP7: every act goes to the public modlog) ──

  private async log(action: ModlogEntry["action"], target: string, reason: string) {
    const log = (await this.store.get<ModlogEntry[]>(K.modlog)) ?? [];
    log.push({ at: iso(this.now), action, target, reason });
    await this.store.put(K.modlog, log);
  }

  private async hide(body: Record<string, unknown>) {
    const targetId = String(body.targetId ?? "");
    const reason = cleanText(body.reason, LIMITS.reason, { multiline: false });
    if (!ITEM_ID.test(targetId)) throw new HttpError(404, "item");
    const doc = await this.store.get<ThreadDoc>(K.thread(targetId.split("-")[0]));
    const item = doc && findItem(doc, targetId);
    if (!doc || !item) throw new HttpError(404, "item");
    item.hidden = { at: iso(this.now), reason };
    await this.saveDoc(doc);
    await this.log("hide", targetId, reason);
    return { ok: true };
  }

  private async voidVotes(body: Record<string, unknown>) {
    const tokenId = String(body.tokenId ?? "");
    const reason = cleanText(body.reason, LIMITS.reason, { multiline: false });
    if (!VOTER_ID.test(tokenId)) throw new HttpError(404, "voter");
    const record = await this.store.get<VoterRecord>(K.voter(tokenId));
    if (!record) throw new HttpError(404, "voter");
    for (const itemId of Object.keys(record.votes)) {
      const votes = (await this.store.get<VotesDoc>(K.votes(itemId))) ?? {};
      delete votes[tokenId];
      await this.store.put(K.votes(itemId), votes);
      const doc = await this.store.get<ThreadDoc>(K.thread(itemId.split("-")[0]));
      const item = doc && findItem(doc, itemId);
      if (doc && item) {
        Object.assign(item, tally(votes, this.now));
        await this.saveDoc(doc);
      }
    }
    const voided = Object.keys(record.votes).length;
    record.votes = {};
    record.voided = { at: iso(this.now), reason };
    await this.store.put(K.voter(tokenId), record);
    await this.log("void-votes", tokenId, reason);
    return { ok: true, voided };
  }

  private async circleRemove(body: Record<string, unknown>) {
    const voterId = String(body.voterId ?? "");
    const reason = cleanText(body.reason, LIMITS.reason, { multiline: false });
    const record = VOTER_ID.test(voterId) ? await this.store.get<VoterRecord>(K.voter(voterId)) : null;
    if (!record) throw new HttpError(404, "voter");
    record.circle = false;
    await this.store.put(K.voter(voterId), record);
    await this.log("circle-remove", voterId, reason);
    return { ok: true };
  }

  private async inviteAdd(body: Record<string, unknown>) {
    const by = cleanText(body.by, LIMITS.name, { multiline: false });
    const code = body.code ? cleanText(body.code, 64, { multiline: false }) : randomId(6);
    const invites = (await this.store.get<Record<string, Invite>>(K.invites)) ?? {};
    invites[code] = { by, createdAt: iso(this.now) };
    await this.store.put(K.invites, invites);
    return { code, by };
  }

  private async inviteRevoke(body: Record<string, unknown>) {
    const code = String(body.code ?? "");
    const invites = (await this.store.get<Record<string, Invite>>(K.invites)) ?? {};
    if (!invites[code]) throw new HttpError(404, "invite");
    invites[code].revoked = true;
    await this.store.put(K.invites, invites);
    return { ok: true };
  }
}
