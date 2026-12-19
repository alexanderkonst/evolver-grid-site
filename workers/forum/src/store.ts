/**
 * ForumStore: the one storage seam of the forum Worker (issue #714, Phase B).
 * JSON get / put / list by key. Only this file knows about Cloudflare KV, so the
 * handler in forum.ts runs the same on any host that can give it these three calls.
 */
export interface ForumStore {
  get<T>(key: string): Promise<T | null>;
  put(key: string, value: unknown, opts?: { ttlSeconds?: number }): Promise<void>;
  /** Keys that start with `prefix` (all pages). */
  list(prefix: string): Promise<string[]>;
}

/** The part of a Cloudflare KV namespace binding we use (no @cloudflare/workers-types needed). */
export interface KVNamespaceLike {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  list(options: { prefix?: string; cursor?: string }): Promise<{
    keys: { name: string }[];
    list_complete: boolean;
    cursor?: string;
  }>;
}

export function kvForumStore(kv: KVNamespaceLike): ForumStore {
  return {
    async get<T>(key: string) {
      return ((await kv.get(key, "json")) as T | null) ?? null;
    },
    async put(key, value, opts) {
      // KV refuses TTLs under 60 s.
      const ttl = opts?.ttlSeconds ? Math.max(60, Math.ceil(opts.ttlSeconds)) : undefined;
      await kv.put(key, JSON.stringify(value), ttl ? { expirationTtl: ttl } : undefined);
    },
    async list(prefix) {
      const names: string[] = [];
      let cursor: string | undefined;
      do {
        const page = await kv.list({ prefix, cursor });
        names.push(...page.keys.map((k) => k.name));
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
      return names;
    },
  };
}

/** In-memory store for tests and local runs. TTLs are ignored. */
export function memoryForumStore(): ForumStore & { data: Map<string, string>; writes: number } {
  const data = new Map<string, string>();
  const store = {
    data,
    writes: 0,
    async get<T>(key: string) {
      const raw = data.get(key);
      return raw === undefined ? null : (JSON.parse(raw) as T);
    },
    async put(key: string, value: unknown) {
      store.writes += 1;
      data.set(key, JSON.stringify(value));
    },
    async list(prefix: string) {
      return [...data.keys()].filter((k) => k.startsWith(prefix)).sort();
    },
  };
  return store;
}
