import { beforeEach, describe, expect, it } from "vitest";
import { LEADERSHIP_CIRCLE_BOARD } from "../../../src/data/forumBoards";
import { LIMITS, allowedOrigin, cleanText, handleForum } from "./forum";
import { sortReplies, sortThreads, wilson } from "./rank";
import { kvForumStore, memoryForumStore, type KVNamespaceLike } from "./store";
import { issueToken, verifyToken } from "./token";

/** Issue #714, Phase B: the forum Worker against an in-memory ForumStore. */

const SIGN = "test-signing-key-0123456789abcdef0123456789";
const ADMIN = "test-admin-key";
const T0 = Date.parse("2026-12-19T12:00:00Z");
const HOUR = 3_600_000;

let store: ReturnType<typeof memoryForumStore>;
let now: number;

interface CallOpts {
  token?: string;
  ip?: string;
  origin?: string;
  admin?: boolean;
}

async function call(method: "GET" | "POST" | "OPTIONS", q: Record<string, unknown>, o: CallOpts = {}) {
  const headers: Record<string, string> = { "CF-Connecting-IP": o.ip ?? "1.1.1.1" };
  if (o.token) headers["X-Forum-Voter"] = o.token;
  if (o.origin) headers.Origin = o.origin;
  if (o.admin) headers.Authorization = `Bearer ${ADMIN}`;
  let url = "https://forum.test/";
  let body: string | undefined;
  if (method === "GET") url += "?" + new URLSearchParams(q as Record<string, string>).toString();
  else if (method === "POST") {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(q);
  }
  const res = await handleForum(new Request(url, { method, headers, body }), {
    store,
    signingKey: SIGN,
    adminKey: ADMIN,
    now: () => now,
  });
  const text = await res.text();
  return { status: res.status, headers: res.headers, json: text ? JSON.parse(text) : null };
}

/** A voter token issued at `at` (default: a day before T0, so its votes count at once). */
async function voterAt(at = T0 - 25 * HOUR) {
  return (await issueToken(SIGN, at)).token;
}

async function newThread(token: string, extra: Record<string, unknown> = {}, ip?: string) {
  const r = await call("POST", { op: "thread", board: "messenger", title: "A title", text: "Body", name: "Ana", ...extra }, { token, ip });
  expect(r.status, JSON.stringify(r.json)).toBe(200);
  return r.json.thread;
}

beforeEach(() => {
  store = memoryForumStore();
  now = T0;
});

describe("posting is open to everyone (Sasha 23:13 MST)", () => {
  it("posts a thread without an invite and without a token; hands back a token; reads it back", async () => {
    const r = await call("POST", { op: "thread", board: "messenger", title: "Hello", text: "First post", name: "Ana" });
    expect(r.status).toBe(200);
    expect(r.json.token).toMatch(/^[0-9a-f]{32}\.\d+\.[0-9a-f]{64}$/);
    expect(r.json.thread).toMatchObject({ boardSlug: "messenger", title: "Hello", author: "Ana", score: 0, replyCount: 0 });
    expect(r.json.thread.voter).toBeUndefined();

    const list = await call("GET", { op: "threads", board: "messenger" });
    expect(list.json.threads.map((t: { id: string }) => t.id)).toEqual([r.json.thread.id]);
    const one = await call("GET", { op: "thread", id: r.json.thread.id });
    expect(one.json.thread.text).toBe("First post");
    const boards = await call("GET", { op: "boards" });
    expect(boards.json.boards.messenger).toEqual({ threadCount: 1, lastActivityAt: r.json.thread.createdAt });
  });

  it("replies, counts replies and lifts the board's last activity", async () => {
    const tok = await voterAt();
    const th = await newThread(tok);
    now += 60_000;
    const r = await call("POST", { op: "reply", threadId: th.id, text: "A reply", name: "Bo" }, { token: tok });
    expect(r.status).toBe(200);
    expect(r.json.reply).toMatchObject({ threadId: th.id, parentId: null, author: "Bo", text: "A reply" });
    const one = await call("GET", { op: "thread", id: th.id });
    expect(one.json.thread.replyCount).toBe(1);
    expect(one.json.replies).toHaveLength(1);
    const boards = await call("GET", { op: "boards" });
    expect(boards.json.boards.messenger.lastActivityAt).toBe(r.json.reply.createdAt);
  });

  it("an invite is optional: a valid one records who invited; an unknown or revoked one is ignored", async () => {
    expect((await call("POST", { op: "invite-add", by: "Sasha" })).status).toBe(401);
    const add = await call("POST", { op: "invite-add", by: "Sasha", code: "seed-1" }, { admin: true });
    expect(add.json).toEqual({ code: "seed-1", by: "Sasha" });
    const tok = await voterAt();
    expect((await newThread(tok, { invite: "seed-1" })).invitedBy).toBe("Sasha");
    expect((await newThread(tok, { invite: "nope" })).invitedBy).toBeUndefined();
    await call("POST", { op: "invite-revoke", code: "seed-1" }, { admin: true });
    expect((await newThread(tok, { invite: "seed-1" })).invitedBy).toBeUndefined();
  });

  it("plain text: HTML tags stripped, control characters dropped, length limits enforced", async () => {
    const tok = await voterAt();
    const th = await newThread(tok, { title: "<b>Bold</b> idea", text: "a <script>x()</script>b\u0007\n\n\n\nc" });
    expect(th.title).toBe("Bold idea");
    const one = await call("GET", { op: "thread", id: th.id });
    expect(one.json.thread.text).toBe("a x()b\n\nc");
    const long = await call("POST", { op: "thread", board: "messenger", title: "x".repeat(141), text: "b", name: "A" }, { token: tok });
    expect(long).toMatchObject({ status: 400, json: { error: "too-long" } });
    const noName = await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: " " }, { token: tok });
    expect(noName).toMatchObject({ status: 400, json: { error: "empty" } });
    expect(cleanText("a < b and c > d", 100)).toBe("a < b and c > d");
  });

  it("unknown board → 404; unknown thread → 404", async () => {
    const tok = await voterAt();
    expect((await call("POST", { op: "thread", board: "nope", title: "t", text: "b", name: "A" }, { token: tok })).status).toBe(404);
    expect((await call("GET", { op: "threads", board: "nope" })).status).toBe(404);
    expect((await call("GET", { op: "thread", id: "t000000000000" })).status).toBe(404);
  });

  it("honeypot: a filled `website` field is refused and nothing is stored", async () => {
    const r = await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: "A", website: "http://spam" });
    expect(r).toMatchObject({ status: 400, json: { error: "rejected" } });
    expect(await store.list("thread/")).toEqual([]);
  });
});

describe("voter token", () => {
  it("verifies its own signature and rejects an edited one", async () => {
    const { token, voter } = await issueToken(SIGN, T0);
    expect(await verifyToken(SIGN, token)).toEqual(voter);
    const [id, at, sig] = token.split(".");
    expect(await verifyToken(SIGN, `${id}.${Number(at) - 1}.${sig}`)).toBeNull();
    expect(await verifyToken(SIGN, `${"0".repeat(32)}.${at}.${sig}`)).toBeNull();
    expect(await verifyToken("another-key-0123456789abcdef0123", token)).toBeNull();
    expect(await verifyToken(SIGN, "garbage")).toBeNull();
  });

  it("a forged token is treated as no token: the write gets a fresh one", async () => {
    const tok = await voterAt();
    const forged = tok.slice(0, -1) + (tok.endsWith("0") ? "1" : "0");
    const r = await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: "A" }, { token: forged });
    expect(r.status).toBe(200);
    expect(r.json.token).toBeDefined();
    expect(r.json.token).not.toBe(forged);
  });
});

describe("voting V1 (FP10)", () => {
  it("one vote per voter per item: again replaces, 0 removes; myVote is shown to the voter", async () => {
    const author = await voterAt();
    const th = await newThread(author);
    const v = await voterAt();
    expect((await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: v })).json).toMatchObject({ score: 1, up: 1, down: 0, myVote: 1 });
    expect((await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: v })).json).toMatchObject({ score: 1, up: 1 });
    expect((await call("POST", { op: "vote", itemId: th.id, value: -1 }, { token: v })).json).toMatchObject({ score: -1, up: 0, down: 1 });
    const seen = await call("GET", { op: "thread", id: th.id }, { token: v });
    expect(seen.json.thread).toMatchObject({ score: -1, myVote: -1 });
    expect((await call("POST", { op: "vote", itemId: th.id, value: 0 }, { token: v })).json).toMatchObject({ score: 0, up: 0, down: 0, myVote: 0 });
    const list = await call("GET", { op: "threads", board: "messenger" }, { token: v });
    expect(list.json.threads[0]).toMatchObject({ score: 0, myVote: 0 });
    // Signed out: no myVote at all.
    expect((await call("GET", { op: "thread", id: th.id })).json.thread.myVote).toBeUndefined();
  });

  it("votes on replies too; a bad value or unknown item is refused", async () => {
    const author = await voterAt();
    const th = await newThread(author);
    const rep = (await call("POST", { op: "reply", threadId: th.id, text: "r", name: "A" }, { token: author })).json.reply;
    const v = await voterAt();
    expect((await call("POST", { op: "vote", itemId: rep.id, value: 1 }, { token: v })).json.score).toBe(1);
    expect((await call("GET", { op: "thread", id: th.id })).json.replies[0].score).toBe(1);
    expect((await call("POST", { op: "vote", itemId: rep.id, value: 2 }, { token: v })).status).toBe(400);
    expect((await call("POST", { op: "vote", itemId: "t000000000000", value: 1 }, { token: v })).status).toBe(404);
  });

  it("no self-votes", async () => {
    const author = await voterAt();
    const th = await newThread(author);
    expect(await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: author })).toMatchObject({ status: 403, json: { error: "own-item" } });
  });

  it("a new voter's vote is stored but weighs 0 until their first post", async () => {
    const th = await newThread(await voterAt());
    const fresh = await voterAt(T0);
    const v = await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: fresh });
    expect(v.json).toMatchObject({ score: 0, up: 0, myVote: 1 });
    // First post (a thread elsewhere) turns the stored vote on.
    await newThread(fresh, { title: "Mine" }, "2.2.2.2");
    expect((await call("GET", { op: "thread", id: th.id })).json.thread.score).toBe(1);
  });

  it("a first reply in the same thread turns the voter's earlier votes there on", async () => {
    const th = await newThread(await voterAt());
    const fresh = await voterAt(T0);
    await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: fresh });
    await call("POST", { op: "reply", threadId: th.id, text: "me too", name: "N" }, { token: fresh });
    expect((await call("GET", { op: "thread", id: th.id })).json.thread.score).toBe(1);
    expect((await call("GET", { op: "threads", board: "messenger" })).json.threads[0].score).toBe(1);
  });

  it("…or until 24 h have passed since the token (recounted on read)", async () => {
    const th = await newThread(await voterAt());
    const fresh = await voterAt(T0);
    await call("POST", { op: "vote", itemId: th.id, value: -1 }, { token: fresh });
    now = T0 + 23 * HOUR;
    expect((await call("GET", { op: "threads", board: "messenger" })).json.threads[0].score).toBe(0);
    now = T0 + 24 * HOUR;
    expect((await call("GET", { op: "threads", board: "messenger" })).json.threads[0].score).toBe(-1);
    expect((await call("GET", { op: "thread", id: th.id })).json.thread.score).toBe(-1);
  });
});

describe("orders: Best and New", () => {
  it("threads: Best = score, ties by newer; New = newest first", async () => {
    const a = await voterAt();
    const t1 = await newThread(a, { title: "one" });
    now += 1000;
    const t2 = await newThread(a, { title: "two" });
    now += 1000;
    const t3 = await newThread(a, { title: "three" });
    for (const ip of ["3.0.0.1", "3.0.0.2"]) {
      await call("POST", { op: "vote", itemId: t1.id, value: 1 }, { token: await voterAt(), ip });
    }
    await call("POST", { op: "vote", itemId: t3.id, value: -1 }, { token: await voterAt(), ip: "3.0.0.3" });
    const ids = async (order: string) =>
      (await call("GET", { op: "threads", board: "messenger", order })).json.threads.map((t: { id: string }) => t.id);
    expect(await ids("best")).toEqual([t1.id, t2.id, t3.id]);
    expect(await ids("newest")).toEqual([t3.id, t2.id, t1.id]);
    // Default is Best.
    expect((await call("GET", { op: "threads", board: "messenger" })).json.threads[0].id).toBe(t1.id);
  });

  it("replies: Best = Wilson lower bound (9 of 10 beats 1 of 1); New = newest first", () => {
    expect(wilson(0, 0)).toBe(0);
    expect(wilson(9, 1)).toBeGreaterThan(wilson(1, 0));
    const r = (id: string, up: number, down: number, createdAt: string) => ({ id, up, down, score: up - down, createdAt });
    const items = [r("a", 1, 0, "2026-12-19T01:00:00Z"), r("b", 9, 1, "2026-12-19T02:00:00Z"), r("c", 0, 0, "2026-12-19T03:00:00Z")];
    expect(sortReplies(items, "best").map((x) => x.id)).toEqual(["b", "a", "c"]);
    expect(sortReplies(items, "newest").map((x) => x.id)).toEqual(["c", "b", "a"]);
    expect(sortThreads(items, "best").map((x) => x.id)).toEqual(["b", "a", "c"]);
  });
});

describe("guards", () => {
  it("posts: 5 per 10 min per token, then 429; the window passes", async () => {
    const tok = await voterAt();
    for (let i = 0; i < LIMITS.post.max; i++) await newThread(tok, {}, `4.0.0.${i}`);
    expect((await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: "A" }, { token: tok, ip: "4.0.0.99" })).status).toBe(429);
    now += LIMITS.post.windowMs;
    expect((await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: "A" }, { token: tok, ip: "4.0.0.99" })).status).toBe(200);
  });

  it("posts: 5 per 10 min per IP across tokens", async () => {
    for (let i = 0; i < LIMITS.post.max; i++) await newThread(await voterAt(), {}, "5.5.5.5");
    const r = await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: "A" }, { token: await voterAt(), ip: "5.5.5.5" });
    expect(r).toMatchObject({ status: 429, json: { error: "rate-limit" } });
  });

  it("votes: 60 per hour per token", async () => {
    const th = await newThread(await voterAt());
    const v = await voterAt();
    for (let i = 0; i < LIMITS.vote.max; i++) {
      expect((await call("POST", { op: "vote", itemId: th.id, value: i % 2 ? 1 : -1 }, { token: v, ip: `6.0.${i}.1` })).status).toBe(200);
    }
    expect((await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: v, ip: "6.9.9.9" })).status).toBe(429);
  });

  it("raw IPs are not stored", async () => {
    await newThread(await voterAt(), {}, "9.8.7.6");
    expect([...store.data.keys(), ...store.data.values()].join(" ")).not.toContain("9.8.7.6");
  });
});

describe("moderation in plain sight (FP7)", () => {
  it("hide: admin only; the item leaves reads; the act is in the public modlog with its reason", async () => {
    const a = await voterAt();
    const th = await newThread(a);
    const rep = (await call("POST", { op: "reply", threadId: th.id, text: "spam", name: "S" }, { token: a })).json.reply;
    expect((await call("POST", { op: "hide", targetId: rep.id, reason: "spam" })).status).toBe(401);
    expect((await call("POST", { op: "hide", targetId: rep.id, reason: "spam" }, { admin: true })).status).toBe(200);
    const one = await call("GET", { op: "thread", id: th.id });
    expect(one.json.replies).toEqual([]);
    expect(one.json.thread.replyCount).toBe(0);
    await call("POST", { op: "hide", targetId: th.id, reason: "off-topic" }, { admin: true });
    expect((await call("GET", { op: "thread", id: th.id })).status).toBe(404);
    expect((await call("GET", { op: "threads", board: "messenger" })).json.threads).toEqual([]);
    expect((await call("GET", { op: "boards" })).json.boards.messenger.threadCount).toBe(0);
    const log = (await call("GET", { op: "modlog" })).json.entries;
    expect(log.map((e: { action: string; target: string; reason: string }) => [e.action, e.target, e.reason])).toEqual([
      ["hide", rep.id, "spam"],
      ["hide", th.id, "off-topic"],
    ]);
  });

  it("void-votes: removes a voter's votes, stops further votes, logs it", async () => {
    const th = await newThread(await voterAt());
    const bad = await voterAt();
    await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: bad });
    const id = (await verifyToken(SIGN, bad))!.id;
    const r = await call("POST", { op: "void-votes", tokenId: id, reason: "vote ring" }, { admin: true });
    expect(r.json).toMatchObject({ ok: true, voided: 1 });
    expect((await call("GET", { op: "thread", id: th.id })).json.thread.score).toBe(0);
    expect((await call("POST", { op: "vote", itemId: th.id, value: 1 }, { token: bad })).status).toBe(403);
    expect((await call("GET", { op: "modlog" })).json.entries[0]).toMatchObject({ action: "void-votes", target: id, reason: "vote ring" });
  });
});

describe("Lead and the Leadership Circle", () => {
  it("lead-choice is stored; reading the choices needs the admin key", async () => {
    const r = await call("POST", { op: "lead-choice", moduleId: "skill-tree", leadWhole: false, name: "Ana", contact: "ana@example.org" });
    expect(r).toMatchObject({ status: 200, json: { ok: true, circle: false } });
    expect((await call("GET", { op: "lead-choices" })).status).toBe(401);
    const all = await call("GET", { op: "lead-choices" }, { admin: true });
    expect(all.json.choices).toHaveLength(1);
    expect(all.json.choices[0]).toMatchObject({ moduleId: "skill-tree", leadWhole: false, name: "Ana", contact: "ana@example.org" });
    expect((await call("POST", { op: "lead-choice", moduleId: "nope", name: "A" })).status).toBe(404);
  });

  it("ticking «lead the whole module» opens posting in the Leadership Circle; reading is open to all", async () => {
    const tok = await voterAt();
    const post = () => call("POST", { op: "thread", board: LEADERSHIP_CIRCLE_BOARD, title: "t", text: "b", name: "A" }, { token: tok });
    expect(await post()).toMatchObject({ status: 403, json: { error: "circle" } });
    await call("POST", { op: "lead-choice", moduleId: "skill-tree", leadWhole: true, name: "A" }, { token: tok });
    expect((await post()).status).toBe(200);
    expect((await call("GET", { op: "threads", board: LEADERSHIP_CIRCLE_BOARD })).json.threads).toHaveLength(1);
  });
});

describe("CORS", () => {
  it("echoes allowed origins, refuses writes from other sites", async () => {
    expect(allowedOrigin("https://findyourtoptalent.com")).toBe(true);
    expect(allowedOrigin("https://my-app-123.lovable.app")).toBe(true);
    expect(allowedOrigin("https://evolver-grid-site.vercel.app")).toBe(true);
    expect(allowedOrigin("https://evil.example")).toBe(false);
    expect(allowedOrigin("https://lovable.app.evil.example")).toBe(false);
    expect(allowedOrigin("http://localhost:8080")).toBe(false);
    expect(allowedOrigin("http://localhost:8080", true)).toBe(true);

    const ok = await call("GET", { op: "boards" }, { origin: "https://findyourtoptalent.com" });
    expect(ok.headers.get("Access-Control-Allow-Origin")).toBe("https://findyourtoptalent.com");
    const pre = await call("OPTIONS", {}, { origin: "https://x.lovable.app" });
    expect(pre.status).toBe(204);
    expect(pre.headers.get("Access-Control-Allow-Headers")).toContain("X-Forum-Voter");
    const evil = await call("POST", { op: "thread", board: "messenger", title: "t", text: "b", name: "A" }, { origin: "https://evil.example" });
    expect(evil).toMatchObject({ status: 403, json: { error: "origin" } });
    expect(evil.headers.get("Access-Control-Allow-Origin")).toBeNull();
  });
});

describe("KV adapter", () => {
  it("reads JSON, writes with a TTL of at least 60 s, lists across pages", async () => {
    const puts: [string, string, unknown][] = [];
    const kv: KVNamespaceLike = {
      async get(key) {
        return key === "a" ? { x: 1 } : null;
      },
      async put(key, value, options) {
        puts.push([key, value, options]);
      },
      async list({ cursor }) {
        return cursor ? { keys: [{ name: "p/2" }], list_complete: true } : { keys: [{ name: "p/1" }], list_complete: false, cursor: "c1" };
      },
    };
    const s = kvForumStore(kv);
    expect(await s.get("a")).toEqual({ x: 1 });
    expect(await s.get("b")).toBeNull();
    await s.put("k", { y: 2 }, { ttlSeconds: 5 });
    expect(puts[0]).toEqual(["k", '{"y":2}', { expirationTtl: 60 }]);
    expect(await s.list("p/")).toEqual(["p/1", "p/2"]);
  });
});
