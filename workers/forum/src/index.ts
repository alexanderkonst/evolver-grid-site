/**
 * Cloudflare Worker entry for the forum API (issue #714, Phase B).
 * Bindings (see wrangler.toml): FORUM_KV (KV namespace). Secrets, set with `wrangler secret put`
 * and never committed: FORUM_SIGNING_KEY, FORUM_ADMIN_KEY. Optional var ALLOW_LOCALHOST="1" for dev.
 */
import { handleForum } from "./forum";
import { kvForumStore, type KVNamespaceLike } from "./store";

export interface Env {
  FORUM_KV: KVNamespaceLike;
  FORUM_SIGNING_KEY: string;
  FORUM_ADMIN_KEY?: string;
  ALLOW_LOCALHOST?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (!env.FORUM_SIGNING_KEY || env.FORUM_SIGNING_KEY.length < 32) {
      return new Response(JSON.stringify({ error: "not-configured" }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    }
    return handleForum(request, {
      store: kvForumStore(env.FORUM_KV),
      signingKey: env.FORUM_SIGNING_KEY,
      adminKey: env.FORUM_ADMIN_KEY ?? "",
      allowLocalhost: env.ALLOW_LOCALHOST === "1",
    });
  },
};
