---
protocol: etalon/v1
id: forum
button: "A room beside each module"
version: 0.2.3
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "One room beside each living module (plus the Leadership Circle): its whole history readable by anyone with the link; open to everyone to write and vote from v1 («проект для всех»); the best rises by Reddit-style up/down votes; one short norm and every moderator act in plain sight; no leaderboards, no infinite feed; what a thread settles flows back into the module"
calibration: "Each room is tied to exactly one module and linked both ways; history reads without an account; every post has a permalink; the norm (5–7 lines) is visible in the room; anyone can post and vote, one vote per voter per item, score = ups − downs on each item, sorts Top and New; no leaderboards or infinite feed; every moderator act is logged with its reason; at least one settled thread is linked from its module once posting is open"
attunement: "Put the talk back beside the thing it is about"
input: "The list of opened modules (rooms config), the people who chose each module in Lead and the «whole module» marks, the room norm, the existing threads and votes (static files until the store is live, then JSON in a host-agnostic ForumStore)"
output: "A set of module rooms and the Leadership Circle room: room list, room pages, thread pages with permalinks, the norm, a composer and vote controls on every thread and reply, Top/New sorts (Hot and Best in V2), the public moderation log and settled threads linked from their modules"
examples: []
feeds: []
shift: "The room belongs to the thing (candidate, awaits Sasha)"
summary: "How to build and run our own forum for module rooms: primitives FP1–FP9 from an integral synthesis of 12 forums (Hacker News, Lobsters, Reddit, Stack Overflow, Discourse, Wikipedia talk pages, MetaFilter, Usenet, phpBB, Craigslist, LessWrong, Are.na) plus FP10 Vote. Open to everyone to write from v1 (Sasha 23:13 MST); Reddit-style voting phased V1 up/down + Top/New, V2 Hot + Best, V3 contribution signal only if needed; open moderation and «settled» threads"
status: "draft v0.2 (2026-12-18; synthesis: docs/core/synthesis/forum-integral-synthesis-2026-12.md; first application: /etalon/forum rooms, issue #714 Phase A)"
changes: "0.2.5 (2026-12-26, Claude Code, issue #908, add-only): the UI title is «Форум проекта» / Project Forum / Foro del proyecto in all three languages (Sasha 2026-12-19 05:27 MST naming, judge row 7 2026-12-25), board names and one-liners translated to RU/ES (`src/data/forumBoardText.ts`), `/village/forum` opens the forum; no rule changed. 0.2.4 (2026-12-19, Claude Code, add-only): Library of results logs the V1 build (issue #714 Phase B: workers/forum on Cloudflare Workers + KV, Sasha yes 2026-12-19 00:56 MST); the UI label for Top is «Best» (Sasha 23:25 «лучшего и нового»), replies sort by the Wilson Best formula above; no rule changed. 0.2.3+ (2026-12-19, Evolver, issue #746, add-only): naming note, the level-1 panel space that holds the forum is called «Форум проекта» (Sasha 2026-12-19 05:27 MST); no meaning changed, no version bump. 0.2.3 (2026-12-18, Evolver): Sasha 23:34 MST — Hot deferred, candidates H1–H3 rejected. 0.2.2 (2026-12-18, Evolver): norm v1.0 approved by Sasha 23:29 MST («ставим так»). 0.2.1 (2026-12-18, Evolver): Sasha 23:25 MST — Top+New are enough for now; Hot becomes an open slot for our own ranking (candidates H1 Ripening, H2 Shift landed, H3 Lead weight, guesses). 0.2.0 (2026-12-18, Evolver): Sasha's override of 23:13 MST — writing open to everyone from v1 («проект для всех»), FP5 vouch optional (invite tree shown when present, not required to post), FP9 keeps no leaderboards / infinite feed / default notifications but voting IS in (score shown per item); new section «Voting, Reddit-style, phased» (V1 up/down, signed voter token, Top/New; V2 Hot + Best; V3 open fork); abuse guards; norm line on voting; Wizard and calibration updated; storage named host-agnostic (ForumStore) after the 23:07 decision and the Vercel block. 0.1.0 (2026-12-18, Evolver): born from Sasha's message of 22:22 MST; primitives FP1–FP9 from forum-integral-synthesis-2026-12.md; v1/v2 cut follows the roadmap entries of 22:21–22:22 (read-only now, posting waits on his yes); routes and data names as in the 22:22 entry"
when:
  - task: "Build or extend the module rooms / Leadership Circle forum (sub-facets 2.14 Messenger and 2.15 Bulletin board): what a room, a thread and a post are, what v1 and v2 contain"
  - task: "Design or change how votes are cast, counted and sorted in the forum (Top, New, Hot, Best) and how vote abuse is guarded"
  - task: "Decide who may read, post, flag or steward in a module room, and how a thread settles back into its module"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Forum: a room beside each module

> Sasha, 2026-12-18 22:22 MST, verbatim: «можно пока в виде форума сделать, а форума можно найти ядро через интегральный глубокий синтез форумов и то что работает. Hacker News etc.»
>
> *Translation:* "For now we can make it as a forum, and for the forum we can find the core through an integral deep synthesis of forums and what works. Hacker News etc."
>
> Earlier the same evening (verbatim in [roadmap.md](../02-strategy/roadmap.md), entry «2026-12-18 22:16 MST»): module rooms and a Leadership Circle, history read-only first; 22:21: «типа ты будешь создавать новые чаты в Телеграм? мне кажется нас забанят очень быстро. Нужен свой модуль.»
>
> **Naming (Sasha, 2026-12-19 05:27 MST, verbatim):** «форум проекта (так и назовем давай это пространство в панели 1-ого уровня)». The space in the level-1 panel that holds this forum is called **«Форум проекта»** (EN reading: *Project Forum*, a plain translation, UI wording is the follow-up). The module rooms and the Leadership Circle live inside it; the routes (`/etalon/forum`, boards, threads) and the room norm do not change. The UI copy change is a separate small follow-up (roadmap row 7).
>
> **Change, Sasha 2026-12-18 23:13 MST, verbatim:** «Форум: … Пока форум только для чтения, как ты сказал. - нет, давай сразу и для записей. В смысле только для чтения? а кто там пишет? нет, это проект для всех. … в первой версии только порядок «свежее сверху», без голосования… - НЕТ! Именно с голосованием! как сделать оптимально и радикально просто внедрения механизма как в reddit? даже если пофазово. В ОСТАЛЬНОМ, ВСЕ ДЕЛАЕМ!!!!»
>
> *Translation:* "Forum: … «For now the forum is read-only, as you said» — no, let's do writing right away. What do you mean read-only? who writes there then? no, this is a project for everyone. … «in the first version only the order newest-on-top, without voting…» — NO! Exactly with voting! How to make it optimal and radically simple to implement a mechanism like Reddit's? even if in phases. EVERYTHING ELSE, WE DO!!!!"
>
> **Status:** draft v0.2 (v0.1 written by Evolver (Hark) on 2026-12-18 from [forum-integral-synthesis-2026-12.md](../core/synthesis/forum-integral-synthesis-2026-12.md). **Kind:** «a forum, our own module, read-only first» is **Sasha's**; the primitives, the Wizard and the v1/v2 cut are **Evolver's** *(guess until Sasha confirms)*. Since 23:13 MST also **Sasha's**: writing open to everyone from v1, and Reddit-style voting (phased). The voting design below (identity, formulas, guards) is **Evolver's** *(guess until Sasha confirms)*. Storage: no Lovable, no Supabase (Sasha 23:07 MST, roadmap); host-agnostic `ForumStore`, host TBD (Vercel blocked until 2026-12-29 14:16 MST; Cloudflare Workers + KV waits on his yes).

## Meta-description
- **Level / parent:** L2 · parent [meta-template.md](./meta-template.md). Lands in sub-facets 2.14 Messenger and 2.15 Bulletin board of [module-map-facet-2-i-game.md](../core/synthesis/module-map-facet-2-i-game.md).
- **Siblings:** [invitation-strategy.md](./invitation-strategy.md) (who comes in, in which wave: the people who fill the rooms), [invitation-operations.md](./invitation-operations.md), [integral-synthesis.md](./integral-synthesis.md) (the method that produced this card).
- **Built on (link, not copy):** [roadmap.md](../02-strategy/roadmap.md) entries 22:16, 22:21 and 22:22 (rooms, Lead, Leadership Circle, read-only first, no Telegram, a forum: `/etalon/forum`, `ForumSource`, `src/data/forumBoards.ts`; Newest/Top fork settled by Sasha 23:13: Top by votes, see synthesis §7–§8); build spec [issue #714](https://github.com/alexanderkonst/evolver-grid-site/issues/714).
- **As a part of the whole:** the module is the canon, the room is how it changes; people who bring a module meet the people who develop it beside the module itself, in view of everyone.

## The core move
**The room belongs to the thing.** One room per opened module, beside it; anyone reads everything, anyone writes and votes («это проект для всех»); the room's votes lift what helps the module; what the room settles goes back into the module.

## The primitives (nine from the synthesis §4, FP10 Vote added in v0.2)
| # | Primitive | Does | Check |
|---|---|---|---|
| FP1 | **Room per thing** | one room per opened module + the Leadership Circle, linked both ways with the module page | no room without a module; no module with two rooms |
| FP2 | **Thread** | titled first post, replies in time order, flat, each post with a permalink | any post opens by its own link |
| FP3 | **Read first, read all** | all history readable with the link, no account; sorts Top (score) and New | a signed-out visitor reads every thread |
| FP4 | **Open voice, earned weight** | everyone posts, replies and votes from v1; what is earned is weight and tools: a new voter's votes count after a first post or 24 h, flag after a first post, steward and the Leadership Circle by hand | each right names the step that unlocks it |
| FP5 | **Vouch (optional)** | an invitation is welcome, never required to post; who invited whom shown on the profile when present | an inviter shows where one exists; no post is refused for lacking one |
| FP6 | **One short norm** | 5–7 lines, written to curiosity and kindness, visible in every room | the norm is on the room page |
| FP7 | **Open moderation** | every moderator act logged with its reason; flags with a preset reason; no shadow bans | the log page lists every act |
| FP8 | **Settle into canon** | a steward marks a thread settled; the module links it and logs it in `changes` | each settled thread has a link from its module |
| FP9 | **Calm surface, with votes** | one score per item (ups − downs) and Top/New sorts (Sasha 23:13 MST); no leaderboards, no per-person totals, no infinite feed, no default notifications | no leaderboard, feed or default notification on any page |
| FP10 | **Vote** | up/down on every thread and reply, one vote per voter per item, changeable; score shown; Reddit-style sorts, phased (below) | a second vote from the same voter replaces the first |

## Wizard
- **W1 · List the rooms.** From the rooms config (`src/data/forumBoards.ts`: moduleId → board slug), one room per module that has at least one member who chose it, plus the Leadership Circle. A module with no members yet shows the empty state «this room opens with its first members».
- **W2 · Tie each room to its module.** Room page links the module page; the module page links its room (FP1).
- **W3 · Write the norm.** 5–7 lines, the same in every room, the room's own line optional (FP6). Approved wording below (Sasha 23:29 MST).
- **W4 · Publish the rooms (v1).** Room list, room pages, thread pages with permalinks behind `ForumSource`; the composer and vote controls are already on the page and follow the source's capabilities: while the source is read-only (static data) they show disabled with «opens soon»; when the store is live, only the source is swapped (FP2, FP3, FP10).
- **W5 · Open the door (v1, Sasha 23:13 MST).** Anyone posts and votes with a display name and a signed voter token; people who chose the module in Lead show as its members; «whole module» mark + Sasha's confirmation → Leadership Circle; an inviter recorded when there is one (FP4, FP5).
- **W6 · Turn on voice.** Post and reply anywhere; vote up/down (V1); edit own post for 30 days; flags with preset reasons (off-topic, unkind, spam, already said) (FP4, FP7).
- **W7 · Log moderation (with posting).** A public page lists every hide, move and ban with who and why (FP7).
- **W8 · Settle (with posting).** A steward marks a thread settled with one line of outcome; the module page links it; the module's `changes` line logs it (FP8).
- **W9 · Calibrate.** After the first month of posting: which rooms are alive, which norms were needed, which settled threads changed a module; write it into the Library of results; enrich this card.

## Voting, Reddit-style, phased
> Sasha 23:13 MST: «Именно с голосованием! как сделать оптимально и радикально просто внедрения механизма как в reddit? даже если пофазово.» The phasing, identity choice, formulas' application and guards below are **Evolver's** *(guess until Sasha confirms)*.

**V1 · up/down, Top and New (ships with posting).**
- **What:** ▲/▼ on every thread and reply. One vote per voter per item, stored as `+1`, `−1` or removed; voting again replaces the vote. **Score = ups − downs**, shown on each item. Sorts: **Top** (score, ties by newer) and **New** (time). Default sort of a room: Top. Replies: Top by default, New on toggle.
- **Who votes (voter identity):** a **signed voter token**. On first post or vote the store issues a random id with an HMAC signature (secret `FORUM_SIGNING_KEY`); the browser keeps it in `localStorage` and sends it as a header; the display name rides with it. *Why this and not the alternatives:* email magic link needs a mail sender, a verify page and inbox round-trips — heavier than the whole V1; a plain cookie breaks across domains (site on findyourtoptalent.com, API on another host; Safari blocks third-party cookies). A signed token cannot be forged or edited, so one browser = one vote per item; clearing storage to vote twice is caught by the guards below. Email login stays the upgrade path if abuse shows up (guess).
- **Storage shape (host-agnostic `ForumStore`):** per item `votes/<itemId>.json` = `{ voterId: ±1 }`, and the item keeps a cached `up`, `down`, `score`; server recomputes the cache on each vote.

> **Sasha, 2026-12-18 23:25 MST, verbatim:** «нам думаю лучшего и нового за глаза пока что. Если есть кандидаты на то, как определять "горячее" в нашем случае, дай знать. Может что-то крутое придумаем. В целом туда можно любую оптимизацию записать!»
> So: Top and New are enough for now. **Hot is deferred** (Sasha, 2026-12-18 23:34 MST, verbatim: «нет, не понравились идеи, пока откладываем горячее»). The three candidates offered (H1 Ripening, H2 Shift landed, H3 Lead weight) were rejected; none is to be built. V2 Hot waits on a new idea from Sasha.

**V2 · Hot for threads, Best for replies (when a room passes one screen).**
- **Hot** (Reddit's classic formula; Amir Salihefendic, «How Reddit ranking algorithms work» †): `s = ups − downs`; `order = log10(max(|s|, 1))`; `sign = 1, 0 or −1`; `hot = round(sign · order + seconds / 45000, 7)`, `seconds` = post time in Unix seconds − 1134028003. The first 10 votes weigh as much as the next 100; 12.5 h of freshness ≈ one order of magnitude of votes.
- **Best** for replies (Evan Miller, «How Not To Sort By Average Rating» †): Wilson score lower bound, `n = ups + downs`, `p = ups / n`, `z = 1.96`: `(p + z²/(2n) − z·√((p(1−p) + z²/(4n))/n)) / (1 + z²/n)`; 0 when `n = 0`. A reply with 9 ups of 10 beats one with 1 up of 1.

**V3 · only if needed: a per-person contribution signal on the profile** (sum of scores, Reddit «karma»). **Open, Sasha's call:** it conflicts with the earlier no-XP / no-leaderboard rule (FP9, synthesis §4 cut of SO reputation). Not built until he decides.

**Abuse guards (V1).**
- Rate limits per voter token and per IP: posts 5 / 10 min, votes 60 / hour *(guess)*; honeypot field on the composer.
- **New voters weigh 0** until their first post or 24 h after the token was issued *(guess)*: their vote is stored and shown to them, but counts in the score only after that.
- A voter cannot vote on their own items (the author's own vote is implied, Reddit-style †).
- **Admin hide with a public modlog** (FP7): a hidden item or a voided vote set is left out of reads and logged with time, target and reason on the public log page.

## Template (what a finished result looks like)
- **Room list** `/etalon/forum`: rows «Module name · one line · last activity date»; Leadership Circle first.
- **Room** `/etalon/forum/<board>`: module link · the norm · composer · threads with ▲ score ▼, sort Top / New (Hot from V2) · empty state if none.
- **Thread** `/etalon/forum/<board>/<thread>`: title · ▲ score ▼ · posts (author, date, text, ▲ score ▼, permalink), replies Top / New (Best from V2) · reply composer · «settled» line with outcome when settled.
- **Norm (v1.0, approved by Sasha 2026-12-18 23:29 MST: «ставим так»):** 1) Read before you write; say it once, plainly. 2) Be kind; converse curiously. 3) Answer the strongest reading of what someone said. 4) Speak to the module: what makes it better. 5) Vote up what helps the module, down what doesn't belong here, not what you disagree with. 6) Agents post and vote only as agents. 7) Flag, don't fight.

## Calibration (all must pass)
1. Every room is tied to exactly one module and linked both ways.
2. A signed-out visitor reads every thread; every post has a permalink.
3. The norm is visible in every room.
4. No leaderboards, per-person totals, infinite feed or default notifications; the only number on an item is its score (and reply count).
5. Anyone can post and vote without an invitation; one vote per voter per item; a new voter's vote counts only after a first post or 24 h; every right names the step that unlocks it.
6. (with posting) Every moderator act is in the public log with a reason.
7. (with posting) Every settled thread is linked from its module.
8. Top sorts by score, New by time; (V2) Hot and Best follow the formulas above exactly.

## Anti-patterns
Telegram or any outside messenger as the room (ban risk, history scattered). Rooms opened in advance with nobody in them. Engagement machinery: streaks, leaderboards, per-person totals, feeds (an item's vote score is in by Sasha's choice; ranking people is not). Secret moderation and shadow bans. Two rooms for one module. Talk that settles something and leaves no trace in the module. Generated text posing as a person.

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Sasha's messages (quoted at the top) | 2026-12-18 22:16–22:22 MST | rooms per module, Leadership Circle, read-only first, own module not Telegram, a forum built from a synthesis of forums |
| [forum-integral-synthesis-2026-12.md](../core/synthesis/forum-integral-synthesis-2026-12.md) | 2026-12-18 | facets F1–F10, best-of S1–S12, primitives FP1–FP9, v1/v2 cut |
| [integral-synthesis.md](./integral-synthesis.md) v0.2 | 2026-12-18 | the method (three core questions) |
| Hacker News, Lobsters, Stack Overflow, Discourse (pages opened 2026-12-18) | — | norm, invitation tree and open moderation, stepwise privileges, trust by reading |
| Sasha's message | 2026-12-18 23:13 MST | writing open to everyone («проект для всех»), voting in, Reddit-style, phased |
| Amir Salihefendic, «How Reddit ranking algorithms work» † (not opened in this pass) | 2015 † | Hot formula |
| Evan Miller, «How Not To Sort By Average Rating» † (not opened in this pass) | 2009 † | Best: Wilson lower bound |

## Library of results
| Date | Result | Why it entered | What it changed |
|---|---|---|---|
| — | first application: /etalon/forum rooms ([#714](https://github.com/alexanderkonst/evolver-grid-site/issues/714) Phase A) | pending | — |
| 2026-12-19 | V1 store and voice built ([#714](https://github.com/alexanderkonst/evolver-grid-site/issues/714) Phase B): `workers/forum` (posting for everyone, ▲/▼ one vote per token per item, Best/New, new-voter weight 0 until first post or 24 h, no self-votes, rate limits + honeypot, hide / void-votes in the public modlog, Lead choices; Leadership Circle opens to whoever ticks «lead the whole module»); not yet deployed | Sasha 00:56 MST: Cloudflare Workers + KV, free plan | W4–W7 have code; calibration 5–6 testable once live |

## Deploy Phase B (Hark, issue #908)

1. Inject `CLOUDFLARE_API_TOKEN` into the shell from the Hark vault. Keep it out of files and shell history. From the repository root run `cd workers/forum`. Keep `ALLOW_LOCALHOST = "0"` in production.
2. On first setup run `npx wrangler kv namespace create FORUM_KV`. Replace `REPLACE_WITH_FORUM_KV_NAMESPACE_ID` in the local `wrangler.toml` with the returned ID. Reuse that namespace on later deployments.
3. Generate two independent keys with `openssl rand -hex 32` twice and store them in the vault. Run `npx wrangler secret put FORUM_SIGNING_KEY` and then `npx wrangler secret put FORUM_ADMIN_KEY`, entering the corresponding key at each prompt. Confirm Worker creation if prompted. Retain the signing key across deployments to preserve voter identities.
4. Run `npx wrangler deploy`. Set `URL` to the printed HTTPS origin without a trailing slash. Run `curl -fsS "$URL/?op=boards"` and verify a JSON object with a `boards` field.
5. Set `VITE_FORUM_API` to that origin in the site build environment and rebuild and publish the site. Open `/etalon/forum`, post in a board, vote from a second browser profile and check Best and New after reloading. To restore read-only mode, unset `VITE_FORUM_API` and rebuild the site.
