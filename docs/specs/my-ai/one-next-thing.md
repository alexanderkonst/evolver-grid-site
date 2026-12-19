# My AI: one next thing (the recommender)

`Template: shift-offer §1b (rule 11 lines) + conceptual-architecture + holonavigation (node before pick) · Version: v0.1 · Shift check: unknown`

> **Status:** Evolver's spec for Sasha, 2026-12-19, issue [#739](https://github.com/alexanderkonst/evolver-grid-site/issues/739). Every rule marked *(guess)* is Evolver's proposal until Sasha corrects it. Serves roadmap D10 (skill tree × quest tree) and the My AI block ([README](./README.md)). Reads the growth tree [`growth-tree-draft-2026-12.md`](../../core/synthesis/growth-tree-draft-2026-12.md) as it stands; if Sasha moves a node there, only the node table in `src/data/nextThingNodes.ts` changes.
>
> **Sasha, 2026-12-19 04:21 MST, verbatim:** «ЗНАЧИТ НАШ ИИ МОЖЕТ НЕВЕРОЯТНО КРУТО ПОРЕКОМЕНДОВАТЬ ЧЕЛОВЕКУ ЧТО-ТО. ПОСЛАТЬ 1 ИНФОГРАФИКУ ОПРЕДЕЛЕННУЮ В НЕДЕЛЮ НАПРИМЕР. рекомендовать один курс за раз (рекомендации могут висеть).» 04:51: «запускай остальное».

## 1. What it is

My AI recommends **one next thing** at a time: the one infographic, course, practice, technology button or person that moves the player to the next node of the growth tree. A recommendation **waits in place** until the player takes it or says Later. No XP, no streak, no comparison to other players.

**Shift this spec carries (rule 11).**
- **Когда:** открыл игру и вокруг сотни материалов: инфографики, курсы, практики, кнопки.
- **Было: мог** выбирать наугад или бросать выбор и закрывать вкладку.
- **Стало: могу** открыть одну вещь, выбранную под мой следующий шаг, и знать по её строке, зачем она мне сейчас.
- *Before · After:* I could pick at random or give up choosing · I can open the one thing chosen for my next step and see from its line why it is mine now.

## 2. Inputs: what My AI knows (the player's known results)

Everything is read from the save that already exists (`useCharacterSheet`, `game_profiles`, `journey_victories`). The recommender asks the player for nothing new.

| Input | Source today | Used for |
|---|---|---|
| `topTalent` | sheet `topTalent` (the reveal) | T1 |
| `qolDone` | sheet `qol` is not null | T3 |
| `resourcesDone` | sheet `assets.count > 0` | T3 |
| `mythSaved` | sheet `uniquenessPhrase` is not null *(guess: the UBB uniqueness artifact is the nearest saved form of the myth until the myth step has its own record)* | T4 |
| `missionTitle` | sheet `missionTitle` | T5 |
| `practiceCount` | `game_profiles.practice_count` | T6 |
| `victories` | sheet `victories` (`journey_victories.step_id`) | T7, T8 |
| `signals` | Excalibur signals A–D logged (empty until the signal log exists; see §10) | branch ④ |
| `history` | the player's own rows in `next_thing_recommendations` (§7) | waiting, Later, cadence |

Guests (no account) get no card: the Quest Board already says «save your character» first.

## 3. Node detection (where the player is)

The trunk is T1–T9 of the growth tree, in its recommended order. A trunk node is **met** when its proof is visible in the inputs:

| Node | Met when | Detectable today |
|---|---|---|
| T1 Дар назван | `topTalent` | yes |
| T2 Дар узнан людьми | `signals` has B (recognized) | no (share flow is a gap in the tree, §5) |
| T3 Жизнь видна целиком | `qolDone` and `resourcesDone` | yes |
| T4 Известно, ради чего | `mythSaved` | approximately |
| T5 Известно, для кого | `missionTitle` | yes |
| T6 Свой ритм | `practiceCount ≥ 7` *(guess: the tree's proof is a practice kept across a lunar cycle; a weekly count is not in the save yet)* | approximately |
| T7 Дар дошёл до человека | `victories` has `webinar`, `first-price` or `first-sale` *(guess)* | approximately |
| T8 Нашёл своих | `victories` has `mastermind` | yes |
| T9 Мастерство упаковано | never, until its proof is logged | no |

**The target node** is the first trunk node, in order, that is not met **and** whose `needs` (the tree's *Needs* column) are met **and** that has at least one eligible item (§4). A node with no live item is skipped, never waited on, so the player is not parked behind a node nobody can walk yet. If the trunk gives nothing, the target is a **branch node** whose parent trunk node is met (branches ①–⑨ open from the trunk node they hang on), in branch order, skipping a branch node once one of its items was taken.

## 4. The pick rule

Deterministic. No model chooses anything.

1. **Waiting wins.** If the player has an **open** recommendation, show it. Nothing new is minted while one is open. (So there is never more than one open recommendation per kind, and in fact never more than one in total.)
2. Otherwise take the target nodes in the order of §3. For each, the **eligible items** are the catalog items with:
   - `item.node` equal to the node (the item's shift matches the node's *Стало*);
   - `live` (a screen or document exists now; non-live items are never shown, there is nothing to open) ;
   - not **taken** before; not in **Later** sleep (14 days after Later, *guess*);
   - **cadence** allows its kind (§5).
3. The first node with any eligible item wins. Inside it, the item with the lowest `rank` (curated order in the catalog) wins; tie, by `id`. Same input, same pick, always.
4. The pick is stored as an **open** row (§7) and shown.

## 5. Weekly cadence

- **Infographic and course:** at most **one new card per kind per week** (7 days from the last time one of that kind was offered, whatever happened to it).
- **Practice, technology button, person:** no weekly limit; still one open card at a time.
- **Never more than one open recommendation** (so never more than one per kind).
- A recommendation that is not taken or dismissed **hangs**: it stays on the card day after day, with no reminder, no push, no email.

## 6. Card copy

One card on the Quest Board, under the player's next quest.

- **Eyebrow:** the kind, one word (Infographic / Course / Practice / Button / Person).
- **Title:** the item's name.
- **Why this, now:** the item's **own rule-11 shift line**: «Когда … · Было: мог … · Стало: могу …» in the player's language, verbatim from the catalog, never rewritten by a model. Where an item has no line of its own the node's line is used (the tree's «= node» convention). Where the model phrasing is on (§8) it adds **one** sentence above the line that ties the player's own known result to it («Твой дар назван: Катализатор. Эта карточка — про следующий шаг …»); the shift line stays under it.
- **Two buttons:** **Take** (opens the item) and **Later**. No third button, no counter, no «+XP», no «N others took this».
- No score, no rank, no streak, no comparison.

## 7. Waiting, Take, Later: what is logged

Table `next_thing_recommendations` (own rows only, RLS `auth.uid() = user_id`; migration in this PR, applied by Lovable):

| Column | Meaning |
|---|---|
| `id`, `user_id` | row, owner |
| `item_id`, `kind`, `node` | what was recommended, of what kind, for which tree node |
| `status` | `open` · `taken` · `later` · `expired` (the item left the catalog or its node was met while it waited; closed by the app, not by the player) |
| `why_text` | the model's one sentence, if any (stored once; the model is not called again) |
| `offered_at`, `resolved_at` | when minted; when Take or Later was pressed |

- **Take:** `status = taken`, `resolved_at = now`, the player goes to the item's route. The item never returns.
- **Later:** `status = later`, `resolved_at = now`. The item sleeps 14 days (*guess*), then may be picked again. The card leaves at once; the next pick (subject to §5) comes on the player's next visit to the Quest Board, so pressing Later never shows another card on the spot.
- What is **not** logged: any score, any comparison, any ranking of players, anything the player did not do themselves.

## 8. Where it runs, and what the model does

- **Pick and node detection:** pure TypeScript in `src/lib/nextThing.ts`, tested in `src/lib/__tests__/nextThing.test.ts`. No network.
- **Catalog:** `src/data/nextThingCatalog.ts` (items with their rule-11 lines) and `src/data/nextThingNodes.ts` (the nine trunk nodes and the branch nodes the catalog uses, with *needs*). Seeded from the growth tree's *Carried by* column; every route in it exists today.
- **Model, only to phrase the why:** the existing edge function `suggest-next-quest` gets a second mode (`mode: "one-next-thing-why"`), no new function. It receives the already-chosen item and the player's known results and returns one sentence. Cheapest model already used there (`google/gemini-3.1-flash-lite`). If it fails, times out or returns nothing, the card shows the shift line alone: the recommender works with no model at all. `suggest-main-quest` and `library-advisor` are read and left unchanged (the first is the old six-step main quest, the second a free-text advisor); `supabase/functions/mcp/index.ts` is not touched.
- **UI:** `OneNextThingCard`, rendered on the Quest Board (`/game/journey`), the place where the player already sees their next quest. The start screen, intro, reveal copy and themes are not changed.

## 9. Done when (for the build)

1. Same inputs always give the same pick (tests).
2. A waiting card is returned unchanged until Take or Later (tests).
3. No second infographic or course is minted inside seven days (tests).
4. With the model switched off, the card still shows (shift line).
5. The only new code on the server side is the extra mode in `suggest-next-quest` and one table.

## 10. Gaps and open points (Sasha's call)

1. **Person** items: no vetted, consented list of people exists to recommend from, so the catalog has none yet. The type and the rule are ready; the list waits for the people directory's consent flow (D6).
2. **T2 / signals A–D** are not logged anywhere yet, so T2 and branch ④.2–④.5 are never met from data; they wait for the signal log (the tree's gap, §5).
3. **Thresholds I guessed:** `practiceCount ≥ 7` for T6, which victories count for T7, the 14-day Later sleep, the 7-day cadence beyond Sasha's «в неделю».
4. **Catalog size:** the first catalog is small on purpose (one to three items per node). Growing it is a content job per node, by the course-update and infographic etalons, not a code job.
5. **Language:** shift lines are in Russian and English; Spanish falls back to English until Sasha signs the Spanish lines.

## 11. Links

- [`growth-tree-draft-2026-12.md`](../../core/synthesis/growth-tree-draft-2026-12.md): the nodes and their shifts.
- [`shift-offer.md` §1b](../../templates/shift-offer.md): rule 11.
- [My AI hub](./README.md).
