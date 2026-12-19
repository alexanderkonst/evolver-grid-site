---
protocol: etalon/v1
id: forum
button: "A room beside each module"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "One room beside each living module (plus the Leadership Circle): its whole history readable by anyone with the link; voice earned step by step by people who chose the module; one short norm and every moderator act in plain sight; no counters, no feed; what a thread settles flows back into the module"
calibration: "Each room is tied to exactly one module and linked both ways; history reads without an account; every post has a permalink; the norm (5–7 lines) is visible in the room; no like counts, leaderboards or infinite feed; every moderator act is logged with its reason; at least one settled thread is linked from its module once posting is open"
attunement: "Put the talk back beside the thing it is about"
input: "The list of opened modules (rooms config), the people who chose each module in Lead and the «whole module» marks, the room norm, and the existing threads (static files in v1, database in v2)"
output: "A set of module rooms and the Leadership Circle room: room list, room pages, thread pages with permalinks, the norm, and (from v2) posting rights, the public moderation log and settled threads linked from their modules"
examples: []
feeds: []
shift: "The room belongs to the thing (candidate, awaits Sasha)"
summary: "How to build and run our own forum for module rooms: nine primitives FP1–FP9 from an integral synthesis of 12 forums (Hacker News, Lobsters, Reddit, Stack Overflow, Discourse, Wikipedia talk pages, MetaFilter, Usenet, phpBB, Craigslist, LessWrong, Are.na). v1 read-only from static data; v2 posting with earned voice, invitation tree, open moderation and «settled» threads, after Sasha's yes"
status: "draft v0.1 (2026-12-18; synthesis: docs/core/synthesis/forum-integral-synthesis-2026-12.md; first application: /etalon/forum rooms, issue #714 Phase A)"
changes: "0.1.0 (2026-12-18, Evolver): born from Sasha's message of 22:22 MST; primitives FP1–FP9 from forum-integral-synthesis-2026-12.md; v1/v2 cut follows the roadmap entries of 22:21–22:22 (read-only now, posting waits on his yes); routes and data names as in the 22:22 entry"
when:
  - task: "Build or extend the module rooms / Leadership Circle forum (sub-facets 2.14 Messenger and 2.15 Bulletin board): what a room, a thread and a post are, what v1 and v2 contain"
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
> **Status:** draft v0.1, written by Evolver (Hark) on 2026-12-18 from [forum-integral-synthesis-2026-12.md](../core/synthesis/forum-integral-synthesis-2026-12.md). **Kind:** «a forum, our own module, read-only first» is **Sasha's**; the primitives, the Wizard and the v1/v2 cut are **Evolver's** *(guess until Sasha confirms)*. Posting (v2) needs a database and costs Lovable credits: it waits on his yes.

## Meta-description
- **Level / parent:** L2 · parent [meta-template.md](./meta-template.md). Lands in sub-facets 2.14 Messenger and 2.15 Bulletin board of [module-map-facet-2-i-game.md](../core/synthesis/module-map-facet-2-i-game.md).
- **Siblings:** [invitation-strategy.md](./invitation-strategy.md) (who comes in, in which wave: the people who fill the rooms), [invitation-operations.md](./invitation-operations.md), [integral-synthesis.md](./integral-synthesis.md) (the method that produced this card).
- **Built on (link, not copy):** [roadmap.md](../02-strategy/roadmap.md) entries 22:16, 22:21 and 22:22 (rooms, Lead, Leadership Circle, read-only first, no Telegram, a forum: `/etalon/forum`, `ForumSource`, `src/data/forumBoards.ts`; open fork Newest/Top, see synthesis §7); build spec [issue #714](https://github.com/alexanderkonst/evolver-grid-site/issues/714).
- **As a part of the whole:** the module is the canon, the room is how it changes; people who bring a module meet the people who develop it beside the module itself, in view of everyone.

## The core move
**The room belongs to the thing.** One room per opened module, beside it; anyone reads everything; people earn their voice by choosing the module and showing up; what the room settles goes back into the module.

## The nine primitives (from the synthesis, §4)
| # | Primitive | Does | Check |
|---|---|---|---|
| FP1 | **Room per thing** | one room per opened module + the Leadership Circle, linked both ways with the module page | no room without a module; no module with two rooms |
| FP2 | **Thread** | titled first post, replies in time order, flat, each post with a permalink | any post opens by its own link |
| FP3 | **Read first, read all** | all history readable with the link, no account; newest activity on top | a signed-out visitor reads every thread |
| FP4 | **Earned voice** | read → post in the chosen module's room → reply anywhere → flag → steward; stewards and the Leadership Circle by hand | each right names the step that unlocks it |
| FP5 | **Vouch** | entry by invitation; who invited whom shown on the profile | every member has an inviter (or «founding») |
| FP6 | **One short norm** | 5–7 lines, written to curiosity and kindness, visible in every room | the norm is on the room page |
| FP7 | **Open moderation** | every moderator act logged with its reason; flags with a preset reason; no shadow bans | the log page lists every act |
| FP8 | **Settle into canon** | a steward marks a thread settled; the module links it and logs it in `changes` | each settled thread has a link from its module |
| FP9 | **Calm surface** | no like counts, leaderboards, infinite feed or default notifications | none of these appear on any page |

## Wizard
- **W1 · List the rooms.** From the rooms config (`src/data/forumBoards.ts`: moduleId → board slug), one room per module that has at least one member who chose it, plus the Leadership Circle. A module with no members yet shows the empty state «this room opens with its first members».
- **W2 · Tie each room to its module.** Room page links the module page; the module page links its room (FP1).
- **W3 · Write the norm.** 5–7 lines, the same in every room, the room's own line optional (FP6). Draft below; Sasha's yes on the wording before v2.
- **W4 · Publish read-only (v1).** Room list, room pages, thread pages with permalinks, from static data behind `ForumSource`; no accounts, no counters (FP2, FP3, FP9).
- **W5 · Open the door (v2, after Sasha's yes).** Members = people who chose the module in Lead; «whole module» mark + Sasha's confirmation → Leadership Circle; the inviter recorded (FP4, FP5).
- **W6 · Turn on voice (v2).** Post in your module's room; reply anywhere after your first post; edit own post for 30 days; flags with preset reasons (off-topic, unkind, spam, already said) (FP4, FP7).
- **W7 · Log moderation (v2).** A public page lists every hide, move and ban with who and why (FP7).
- **W8 · Settle (v2).** A steward marks a thread settled with one line of outcome; the module page links it; the module's `changes` line logs it (FP8).
- **W9 · Calibrate.** After the first month of posting: which rooms are alive, which norms were needed, which settled threads changed a module; write it into the Library of results; enrich this card.

## Template (what a finished result looks like)
- **Room list** `/etalon/forum`: rows «Module name · one line · last activity date»; Leadership Circle first.
- **Room** `/etalon/forum/<board>`: module link · the norm · threads, newest activity first · empty state if none.
- **Thread** `/etalon/forum/<board>/<thread>`: title · posts (author, date, text, permalink) · «settled» line with outcome when settled.
- **Norm (draft, Evolver):** 1) Read before you write. 2) Be kind; converse curiously. 3) Answer the strongest reading of what someone said. 4) Speak to the module: what makes it better. 5) Say it once, plainly. 6) Agents post only as agents. 7) Flag, don't fight.

## Calibration (all must pass)
1. Every room is tied to exactly one module and linked both ways.
2. A signed-out visitor reads every thread; every post has a permalink.
3. The norm is visible in every room.
4. No like counts, leaderboards, infinite feed or default notifications.
5. (v2) Every right names the step that unlocks it; every member has an inviter.
6. (v2) Every moderator act is in the public log with a reason.
7. (v2) Every settled thread is linked from its module.

## Anti-patterns
Telegram or any outside messenger as the room (ban risk, history scattered). Rooms opened in advance with nobody in them. Engagement machinery: counts, streaks, leaderboards, feeds. Secret moderation and shadow bans. Two rooms for one module. Talk that settles something and leaves no trace in the module. Generated text posing as a person.

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Sasha's messages (quoted at the top) | 2026-12-18 22:16–22:22 MST | rooms per module, Leadership Circle, read-only first, own module not Telegram, a forum built from a synthesis of forums |
| [forum-integral-synthesis-2026-12.md](../core/synthesis/forum-integral-synthesis-2026-12.md) | 2026-12-18 | facets F1–F10, best-of S1–S12, primitives FP1–FP9, v1/v2 cut |
| [integral-synthesis.md](./integral-synthesis.md) v0.2 | 2026-12-18 | the method (three core questions) |
| Hacker News, Lobsters, Stack Overflow, Discourse (pages opened 2026-12-18) | — | norm, invitation tree and open moderation, stepwise privileges, trust by reading |

## Library of results
| Date | Result | Why it entered | What it changed |
|---|---|---|---|
| — | first application: /etalon/forum rooms ([#714](https://github.com/alexanderkonst/evolver-grid-site/issues/714) Phase A) | pending | — |
