# etalon-forum: the forum API for `/etalon/forum` (issue #714, Phase B)

A Cloudflare Worker with one KV namespace (free plan, Sasha 2026-12-19 00:56 MST). It follows the
forum etalon `docs/templates/forum.md` 0.2.3: everyone can post and vote, a voter has a signed
token, one vote per voter per item, sorts Best and New, a new voter's votes count after their
first post or after 24 h, no self-votes, rate limits and a honeypot, and hide / void-votes go to
a public modlog. The site talks to it through `src/lib/forum/HttpForumSource.ts`, behind the same
`ForumSource` interface as the static Phase A data.

- `src/forum.ts` is the handler: `fetch(Request) → Response`, with no host SDK.
- `src/store.ts` holds `ForumStore` (get / put / list JSON) and the KV adapter. It is the only file that knows about KV.
- `src/token.ts` is the voter token (HMAC-SHA256 through Web Crypto).
- `src/rank.ts` has the orders. Threads "best" = score, ties go to the newer one. Replies "best" = Wilson lower bound.
- `src/forum.test.ts` runs the handler on an in-memory store (`npx vitest run workers/forum`).

## Deploy (Hark, via the Cloudflare API or wrangler)

Account: `fdc244aa2272099463f5f451b466c0cc` (already in `wrangler.toml`). Nothing secret is in the repo.

1. **KV namespace.** Run `npx wrangler kv namespace create FORUM_KV` (or call API `POST /accounts/{account_id}/storage/kv/namespaces` with `{"title":"etalon-forum-FORUM_KV"}`). Put the returned id in `wrangler.toml` in place of `REPLACE_WITH_FORUM_KV_NAMESPACE_ID`, or keep the file as is and give the binding in the API upload metadata (step 3).
2. **Secrets** (random values, keep them outside the repo):
   - `npx wrangler secret put FORUM_SIGNING_KEY`: at least 32 characters (e.g. `openssl rand -hex 32`). It signs voter tokens and hashes IPs. Changing it later logs every voter out.
   - `npx wrangler secret put FORUM_ADMIN_KEY`: the Bearer key for admin ops.
3. **Deploy.** From `workers/forum/`, run `npx wrangler deploy`. Through the API instead: bundle `src/index.ts` (it imports `../../../src/data/forumBoards.ts`, so bundle it, e.g. `npx wrangler deploy --dry-run --outdir dist`), then `PUT /accounts/{account_id}/workers/scripts/etalon-forum` with metadata `{"main_module":"index.js","compatibility_date":"2026-12-01","bindings":[{"type":"kv_namespace","name":"FORUM_KV","namespace_id":"<id>"},{"type":"plain_text","name":"ALLOW_LOCALHOST","text":"0"}]}`. Set the secrets with `PUT .../scripts/etalon-forum/secrets`.
4. **Check:** `curl "https://etalon-forum.<subdomain>.workers.dev/?op=boards"` should answer `{"boards":{}}`.
5. **Turn the site on.** Set `VITE_FORUM_API=https://etalon-forum.<subdomain>.workers.dev` in the site's build env (Lovable / Vercel) and rebuild. If it is not set, or the API cannot be reached, the forum shows the static data, read-only, with «Opens soon».

CORS allows `https://findyourtoptalent.com`, `https://www.findyourtoptalent.com`,
`https://evolver-grid-site.vercel.app` and `https://*.lovable.app`. For local dev, set the var `ALLOW_LOCALHOST = "1"`.

## API

GET is open to everyone. POST takes a JSON body with `op`. Voter header: `X-Forum-Voter: <token>`. A write without a valid token gets a new one in the response (`token`), which the browser keeps.

| Op | Method | Body / query | Who |
|---|---|---|---|
| `boards` | GET | – | all |
| `threads` | GET | `board`, `order=best\|newest` | all |
| `thread` | GET | `id`, `order=best\|newest` (replies) | all |
| `modlog` | GET | – | all |
| `token` | POST | – | all |
| `thread` | POST | `board, title ≤140, text ≤4000, name ≤60, invite?, website (honeypot, empty)` | all (Leadership Circle: those who ticked «lead the whole module») |
| `reply` | POST | `threadId, parentId?, text, name, invite?, website` | all (same circle rule) |
| `vote` | POST | `itemId, value: -1\|0\|1` | all, not on your own posts |
| `lead-choice` | POST | `moduleId, leadWhole, name, contact?, website` | all |
| `lead-choices`, `invites` | GET | – | admin |
| `hide` | POST | `targetId, reason` | admin, logged |
| `void-votes` | POST | `tokenId, reason` | admin, logged |
| `circle-remove` | POST | `voterId, reason` | admin, logged |
| `invite-add` / `invite-revoke` | POST | `by, code?` / `code` | admin |

Admin: `Authorization: Bearer <FORUM_ADMIN_KEY>`.

## Free-plan budget

KV free tier: 100,000 reads and 1,000 writes a day. One post costs about 5 writes (thread, board index, boards summary, voter, IP counter). One vote costs 4–5. So the free plan carries roughly 200 posts or votes a day, which is enough at launch. If that fills up, writes fail with a 500 and reads keep working. Workers Paid ($5/month) raises the limit to 1M writes. KV has no transactions, so two writes to the same thread in the same second can lose one update. That is fine at launch scale. If it starts to matter, move to a Durable Object behind the same `ForumStore`.
