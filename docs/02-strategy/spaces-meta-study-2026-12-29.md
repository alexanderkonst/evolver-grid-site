---
id: spaces-meta-study-2026-12-29
status: draft, Evolver
template: meta-study v0.2.3, product mode (§10d)
basis: Sasha's approved nine spaces (2026-12-29 21:00 MST) and his four questions of the same message
date: 2026-12-29
feeds: [game_spaces.md, roadmap J-W4, research/social-network]
---

# Quests, forum, residents and the missing space: a meta-study of the village

> **Kind** (documentation etalon rule 5): the nine spaces and the four questions are **Sasha's**, verbatim below. The corpus reading, the rules and every recommendation are **Evolver's** *(guess until Sasha confirms)*. Sasha's approved list stays unchanged; anything added is marked *(recommendation, Evolver)*. Nothing here is a build order: build tasks go only through the roadmap (row J-W4 aligns the live places to the nine).

## Short answer (four recommendations)

| # | Sasha's question | Recommendation | Confidence |
|---|---|---|---|
| Q1 | Where do quests go? «В дом?» | **Yes for the log, no for the source.** Your quest log lives in **Дом** (and one tap from anywhere). Quests are **handed out where they happen**: the village board on **Площадь**, course quests in **Обучение**, shared quests in **Коллектив**, a request from a person in their chat. No separate quest space. | high |
| Q2 | Am I missing a space? | **No tenth space is needed beyond the forum.** Three things every village game has are already covered without a new space: the **gate** (the one-question test is the entrance), the **mailbox** (1:1 chat inbox at the door of Дом), the **residents list** (see Q4). One gap to check: match-making has no named home in the nine. | medium |
| Q3 | Forum: on the Plaza or separate? «склоняюсь к отдельному» | **Separate, as you lean: «Форум» as its own space *(recommendation, Evolver)*, with its door on Площадь.** Plaza = look (board, feed, Hall of Honor); Forum = talk (slow threads). Threads also open next to a thing (a course, a quest, an event). | medium-high |
| Q4 | Yellow pages or directory? | **Name it «Жители» / Residents *(recommendation, Evolver)*.** Faces, one line each, a «Написать» button on each card. It lives in **Кафе** (Cafe = meeting people), with a door from Площадь. Not its own space. | high on the name, medium on the place |

## 1. Input

1. **Question.** Where in a nine-space digital village do quests, the forum and the people directory belong, and is a space missing? Hole: J-W4 (nine spaces aligned on the site). Seams: the player path (test → one sentence → activation pack of ten courses → Дом → Excalibur → match-making → Коллектив) and the social layer (profile + 1:1 chat).
2. **Already decided.** Nine spaces, approved 2026-12-29 21:00 MST ([game_spaces.md](./game_spaces.md)). Forum is its own module with open writing and Reddit-style voting (Sasha 2026-12-18 23:13 MST, [forum synthesis](../core/synthesis/forum-integral-synthesis-2026-12.md) §8). No separate «social network» space; Sasha's sketch: «CAFE = MEETING PEOPLE», «ВЕЧЕ: HALL OF FAME, FORUM (BY MODULE)» ([social-network study](./research/social-network/README.md) §1).
3. **Target numbers.** None. Failure conditions below are product thresholds marked *(guess)*.
4. **Sasha's words**, 2026-12-29 21:00 MST, verbatim:
   - «Список v2: Дом, Обучение, Кафе, Коллектив (Коллектив Суверенных Фаундеров), Магазин, Афиша, Площадь, ИИ, Галерея.»
   - «Мне только непонятно куда квесты поставить. В дом? Сделай мета-исследование как в культовых играх делаются квесты.»
   - «Какое-то пространство упускаю?»
   - «Еще есть форум кстати, может еще на площадь? Или отдельным пространством? склоняюсь к отдельному.»
   - «И еще есть yellow pages, желтые страницы. Или директория? там будут профили, и кнопка написать кому-то. Посоветуй, сделай мета-исследование.»

## 2. Step 0: in plain sight (our repo first)

| Premise | Tag |
|---|---|
| Quests already exist: one Quest Board at `/game/journey` (`src/components/game/QuestBoard.tsx`, WP-11, with the «What happened» deeds feed A16), quest pages `/game/journey/quest/:questId`, a quest board inside `/game/your-ai`. | observed (repo, 2026-12-29) |
| Forum already exists: `/forum`, `/etalon/forum/:board/:thread`, `/village/forum`. | observed (repo) |
| Directory already exists: People Directory `/game/collaborate/people` (unlocked 2026-11-22, #397) with Write from profile and directory; inbox `/game/messages` (A6, #363). | observed (repo; social-network study §2) |
| Excalibur has routes `/excalibur`, `/game/excalibur`; match-making has no space of its own in the nine. | observed (repo, list) |
| In Latin, *forum* is the town square itself (Forum Romanum). «Форум на площади» is close to a tautology, so the two need different jobs, not just different names. | observed (etymology; ⬜ no source opened, common knowledge) |

So, as in the social-network run, this is a **placing and naming job**, not a building job.

## 3. Corpus and control columns

Control columns are our own product rules: **C1** no vanity counts or comparing people (rule 2.9) · **C2** consent before private contact · **C3** points to real life · **C4** finite surface. ✓ passes by its own design, ✗ fails, ~ partly, n/a not applicable. Registers: G game, P product, F foil. Tags: ✅ page opened and read; 🟡 search excerpt of the page (often the primary wiki or the company's own blog); ⬜ from memory, verify.

| # | Exemplar | Reg | D1 Answer: where quests / talk / people live | C1 | C2 | C3 | C4 | D9 Relation | D10 Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Stardew Valley, quests | G | Two sources: story quests come **by mail to your house**; daily Help Wanted quests on the **bulletin board outside Pierre's store** in town. All tracked in one **journal** opened from the clock, anywhere. Help Wanted lasts 2 days; no penalty for dropping. | ~ | n/a | n/a | ✓ | same (source in town, log with you) | [stardewvalleywiki.com/Quests](https://stardewvalleywiki.com/Quests) ✅ |
| 2 | Stardew Valley, Community Center bundles | G | A **shared building** where you restore the town by giving; each finished room changes the world (a bridge repaired); finale is a ceremony in **Town Square**. Progress visible from your menu anywhere. | ✓ | n/a | ~ | ✓ | stronger (quests that rebuild a commons) | [stardewvalleywiki.com/Bundles](https://stardewvalleywiki.com/Bundles) ✅ |
| 3 | World of Warcraft, quest givers + Quest Log | G | Quests come **from people** standing in the world (the «!» over their heads, ⬜); carried in a **Quest Log** with a hard cap (20, then 25, then 35); since 6.0.2 the log is **built into the world map**, sorted by region. | ✗ (XP colors) | n/a | n/a | ✓ (cap) | same | [warcraft.wiki.gg/wiki/Quest_log](https://warcraft.wiki.gg/wiki/Quest_log) ✅ |
| 4 | WoW housing: Endeavors, Neighborhood Roster | G | Monthly **neighborhood-wide tasks** done together; the **Neighborhood Roster** (residents by name, online status, plot) opens from the **Bulletin Board at the town center** (in alpha it was called «Task Board»). | ~ | n/a | n/a | ✓ | stronger (board + roster in one spot) | [Endeavors](https://warcraft.wiki.gg/wiki/Endeavors) 🟡, [Neighborhood Roster](https://warcraft.wiki.gg/wiki/Neighborhood_Roster) 🟡, [Founders Point Bulletin Board](https://warcraft.wiki.gg/wiki/Founders_Point_Bulletin_Board) 🟡 |
| 5 | Zelda BotW / TotK, Adventure Log | G | Every quest has a **named giver in a named village**; all carried in the **Adventure Log** (Plus button, anywhere); can be pinned on the map. Main quests, shrine quests, side quests, memories. | ✓ | n/a | n/a | ~ | same | [zelda.fandom.com/wiki/Adventure_Log](https://zelda.fandom.com/wiki/Adventure_Log) ✅ |
| 6 | Skyrim, bounties and radiant quests | G | Ask the **innkeeper** or the **Jarl's steward** «any work?»; endless generated bounties; journal carries them. Rumors at the inn. | ✓ | n/a | n/a | ✗ (endless) | weaker (endless) | [UESP Bounty Quests](https://en.uesp.net/wiki/Skyrim:Bounty_Quests) 🟡, [UESP Radiant](https://en.uesp.net/wiki/Skyrim:Radiant) 🟡 |
| 7 | Animal Crossing NH | G | **Resident Services** is the civic hub; the **plaza** and the **bulletin board** stand outside it (notes from players and villagers, events, birthdays). Nook Miles goals sit in your **phone**, carried with you. | ✗ (miles tiers) | ✓ | ~ | ✓ | same (plaza = notices, phone = goals) | [Resident Services](https://nookipedia.com/wiki/Resident_Services) 🟡, [Bulletin board](https://nookipedia.com/wiki/Bulletin_board) 🟡, [Nook Miles](https://nookipedia.com/wiki/Nook_Miles) ✅ |
| 8 | Destiny 2, Tower + Quests tab | G | Quests and bounties picked up from **vendors in the Tower** (the social hub); carried in the Quests tab (once called «Pursuits»), cap 63; abandoned quests go to a **Quest Archive** kiosk in the Tower. | ✗ | n/a | n/a | ~ | same shape | [destiny.wiki/wiki/Pursuits](https://destiny.wiki/wiki/Pursuits) 🟡, [Bungie Help: Tower](https://help.bungie.net/hc/en-us/articles/45546622514580--5-What-is-the-Tower) 🟡 |
| 9 | Disco Elysium, tasks | G | Tasks **arise from conversations** with people and from looking at things; all land in the **journal**. Most tasks are optional. | ✓ | n/a | n/a | ✓ | stronger (quests from people) | [discoelysium.wiki.gg/wiki/Tasks](https://discoelysium.wiki.gg/wiki/Tasks) 🟡 |
| 10 | Outer Wilds, ship log | G | **No quest givers, no quest list.** The ship log records only what you learned; «rumor mode» draws your open questions as a map. «Knowledge is the only reward» (Beachum, GDC 2021). | ✓ | n/a | ✓ | ✓ | strongest fit for a game of self-knowledge | [GDC 2021 slides](https://media.gdcvault.com/GDC+2021/beachum_gdc_2021(1).pdf) 🟡, [Outer Wilds wiki: Computer](https://outerwilds.fandom.com/wiki/Computer) 🟡 |
| 11 | Habitica | G (real life) | Quests are **scrolls you start with your party**; your real-life tasks damage the boss. Missed dailies hurt the whole party. | ✗ (XP) | n/a | ✓ | ✓ | different (shared accountability, punishing) | [Habitica wiki: Quests](https://habitica.fandom.com/wiki/Quests) 🟡, [Boss](https://habitica.fandom.com/wiki/Boss) 🟡 |
| 12 | Duolingo quests | G (real life) | Daily and friend quests shown on your own home tab ⬜ verify. | ✗ ⬜ | n/a | ~ | ✓ | weaker | ⬜ verify |
| 13 | Discord forum channels | P | Forum is a **separate channel type** next to chat: «a place designed for focused discussions, not just free-range chatting»; posts don't get buried. | ✓ | n/a | n/a | ~ | stronger on Q3 | [Discord blog, 2022-09-14](https://discord.com/blog/forum-channels-space-for-organized-conversation) 🟡, [Forum Channels FAQ](https://support.discord.com/hc/en-us/articles/6208479917079-Forum-Channels-FAQ) 🟡 |
| 14 | Read.cv | F | A beautiful profile directory as a **destination of its own**; wound down Jan 2025 after joining Perplexity. | ✓ | ✓ | ~ | ✓ | foil for «directory as a space» | [read.cv/a-new-chapter](https://read.cv/a-new-chapter) 🟡 |
| 15 | Polywork | F | Profile-first network, raised large rounds, **shut down 31 Jan 2025**. | ~ | ✓ | ~ | ~ | foil, same lesson | [Polywork homepage notice](https://www.polywork.com/) 🟡, [founder post](https://x.com/multiplay3r/status/1873859669065978327) 🟡 |
| 16 | Lunchclub | F | AI books 1:1 meetings from your goals; app frozen since March 2022; reports of meetings booked without the user's knowledge. | ✓ | ✗ | ✓ | ✓ | foil for consent in match-making | [lunchclub.com/faq](https://lunchclub.com/faq) 🟡, [Omnitwine status page](https://omnitwine.com/lunchclub/status) 🟡 (secondary) |
| 17 | LinkedIn «My Network» | P | People directory and invites live **inside** the network tab, not a separate place ⬜ verify. | ✗ | ~ | ~ | ✗ | weaker | ⬜ verify |

**Registers:** games 12 (met), products 2 (thin, reported not padded), foils 3 (met). Bumble Bizz, Second Life, Habbo were in the brief but not opened: not used.

## 4. Dossiers (D2 to D7, shortest form)

| Exemplar | D2 What does the placing work | D5 §4 product check | D6 Brilliant move | D7 Failure / criticism |
|---|---|---|---|---|
| Stardew quests | the board in town gives, the journal holds | none | two channels: mail to your house for story, board in town for daily help | none found |
| Stardew bundles | a shared building | none | quests that visibly rebuild the commons, finale in the square | none found |
| WoW log | NPC givers + capped log on the map | XP colors rank quests (C1 ✗) | the cap keeps the log finite | none found in source |
| WoW Endeavors / Roster | the town-center board | company claim, no method | board opens both the shared tasks and the residents list | 🟡 only |
| BotW Adventure Log | named giver per village | none | every quest has a face and a place | none found |
| Skyrim | innkeeper, steward | radiant = endless supply | «any work?» asked of a person | endless bounties feel generic ⬜ |
| ACNH | Resident Services + plaza board; phone | Nook Miles tiers are counts (C1 ✗) | notices on the plaza, goals in your pocket | none found |
| Destiny 2 | vendors in the social hub | none | archive kiosk for abandoned quests | cap 63 fills with bounties (players stack them) 🟡 |
| Disco Elysium | conversations | none | quests are born in talk | none found |
| Outer Wilds | the log itself | none | open questions drawn as a map of what you know | can feel aimless (reviews) 🟡 |
| Habitica | party + scroll | punishment via party damage | real-life tasks move a shared story | shame mechanics ⬜ |
| Discord forums | channel type | none | forum ≠ chat: slow and findable vs fast and gone | none found |
| Read.cv, Polywork | standalone profile product | selection: early fans self-select | beautiful profiles | both closed in 2025 |
| Lunchclub | AI matching | company claim «always AI» | goal-based 1:1 intros | meetings booked without knowledge (C2 ✗) |

## 5. Facets and what the corpus says

- **F1 Where a quest is given.** Almost always **in the world, by a person or a board in a public spot**: Pierre's board (1), quest givers (3, 5), innkeeper (6), Tower vendors (8), conversations (9), the town-center board (4). Exception: Outer Wilds (10), where curiosity gives the quest.
- **F2 Where a quest is carried.** Always **with you**, one press from anywhere: journal (1), Quest Log (3), Adventure Log (5), Quests tab (8), journal (9), ship log (10), phone (7). No cult game makes you walk to a room to see your own active quests.
- **F3 Shared quests.** Live in a **commons building or the neighborhood**: Community Center (2), Endeavors (4), party (11).
- **F4 Talk.** Notes on a plaza board are short and civic (7, 4); real discussion is a **separate, slow place** (13).
- **F5 People.** The residents list sits **where people already gather**: the town-center board (4), the network tab (17). Directory as its own destination died twice (14, 15).
- **F6 Consent.** Matching that acts for you without asking fails (16).

## 6. Recommendations in detail

### Q1. Quests: log in Дом, sources across the village (confidence: high)

**Why.** F1 + F2 hold across 10 of 12 games: given in public, carried in private. Дом is the player's own place, so it is the natural home for «what I'm on now». Putting quest *sources* in Дом as well would break F1: quests would stop sending the player out into the village (C3 points to real life). Outer Wilds (10) shows the best version for a game of being you: the log can be a **map of what you have learned about yourself and what is still open**, not a chore list.

**Concretely** *(recommendation, Evolver)*: Дом holds **«Мои квесты»** (log, finite, a cap like WoW's), one tap away from every screen. Sources: Площадь board = village quests (like Stardew's Help Wanted and WoW's board); Обучение = course quests from the ten courses; Коллектив = shared quests that change the village (like Community Center bundles); a person can hand you a quest in 1:1 chat (Disco Elysium). The existing Quest Board at `/game/journey` becomes the log in Дом; its deeds feed «What happened» moves to Площадь (as in the social-network study R4).

**Precedents:** Stardew (board outside Pierre's + journal), WoW (givers + capped log on the map), BotW (named giver per village + Adventure Log), Outer Wilds (log as a map of knowledge).

### Q2. Missing space: none beyond the forum (confidence: medium)

**Why.** Against Stardew and ACNH, the nine cover home (farm / house), learning (library, museum), cafe (Saloon), commons (Community Center / Resident Services), shop (Pierre's / Nook's Cranny), events (festivals, board notices), plaza, a wise helper (Wizard ⬜), gallery (museum). What village games add, and how we cover it without a new space:

| Typical place | In village games | Our cover *(recommendation, Evolver)* |
|---|---|---|
| Gate / airport / bus stop | ACNH airport ⬜, Stardew bus stop ⬜ | the one-question test is the gate; not a space, the edge of the map |
| Mailbox | Stardew story quests arrive by mail (1) | 1:1 inbox at the door of Дом |
| Residents list | WoW roster (4) | «Жители» in Кафе (Q4) |
| Quest board | Pierre's board (1), WoW board (4) | a board on Площадь (Q1) |
| Forum | Discord (13) | «Форум», tenth space (Q3) |

**One gap to check, not a new space:** match-making (the step after Excalibur) has no named home among the nine. Cafe (meeting people) is the closest fit; Lunchclub (16) warns that matching must ask before it books anything (C2).

**Precedents:** Stardew, ACNH, WoW housing.

### Q3. Forum: separate space, door on the Plaza (confidence: medium-high)

**Why.** Discord (13) added forums as a separate kind of place exactly because chat buries slow talk; that matches your lean and the 2026-12-18 decision that the forum is its own module. ACNH and WoW keep only short notices on the plaza board (7, 4). The Latin word makes the risk visible: *forum* means «square», so if both exist they need different jobs: **Площадь = see** (board, deeds feed, Hall of Honor, Afisha's headlines), **Форум = talk** (threads, votes on posts only, never on people). Rule R5 from the social-network study still holds: threads can also open next to a thing (course, quest, event, shop item).

**Cost:** ten spaces instead of nine. If you want to keep exactly nine, the fallback is «Форум» as a building on Площадь (one tap in), same jobs split.

**Precedents:** Discord forum channels, ACNH plaza board, WoW town-center board, our forum synthesis §8.

### Q4. «Жители» / Residents, in Кафе (confidence: high on the name, medium on the place)

**Why the name.** «Yellow pages» is a phone-book metaphor for businesses; «директория» is a software word. A village has **жители**: ACNH calls its people residents and its hub Resident Services (7); WoW calls the list the Neighborhood **Roster** of **residents** (4). «Жители» says these are people who live here, not listings. EN «Residents», ES «Vecinos» ⬜ (linguistic card pending).

**Why in Кафе.** Your sketch says «CAFE = MEETING PEOPLE». Directory as a destination of its own failed twice (Read.cv, Polywork); the list lives best where people already meet (4, 17). A door from Площадь keeps it findable.

**Each card** *(recommendation, Evolver)*: face, name, the one-sentence uniqueness, «Open to», a «Написать» button (opens 1:1 chat with a first-message request, so consent comes first, C2). No counts of followers or deeds on cards (C1). Every face anywhere in the village links to the same profile page (social-network study R1).

**Precedents:** WoW Neighborhood Roster, ACNH residents, foils Read.cv and Polywork.

## 7. Ranked rules (product mode, each with a failure condition)

| Rule | Why from what | Failure condition *(guess)* | Hole |
|---|---|---|---|
| **S1** One quest log, in Дом, one tap from every screen; quests are given only in the space where they happen. | observed: F1 + F2 in 10 of 12 games | Fails if, 30 days after launch, under half of players who accept a quest open the log again within 7 days, or over half of accepted quests come from Дом itself (the log became the source). | J-W4 |
| **S2** «Жители» lives in Кафе; every card has «Написать» behind a request; no counts on cards. | observed: WoW roster, sketch; foils 14, 15, 16 | Fails if under 1 in 4 weekly active residents opens Жители in a week, or under 1 in 10 card views lead to «Написать». | 2.13, A6 |
| **S3** Площадь shows, Форум talks; Форум is its own space with a door on Площадь. | observed: Discord, ACNH board; etymology | Fails if after 4 weeks more than half of forum threads are one-line notices (they belonged on the board), or the board fills with long debates. | 2.15 |
| **S4** No tenth space beyond Форум; gate, mailbox and roster ride on existing spaces. | derived from the comparison table | Fails if, in the first walk-throughs, players ask «where is X» for a thing with no door from the map more than once per session. | J-W4 |

Ranked by: most observed, fewest free choices, cheapest to check. S1 and S2 first.

## 8. Decisions for Sasha (at most three)

1. **Forum:** tenth space «Форум» with its door on Площадь, or a building inside Площадь to keep exactly nine?
2. **Name:** «Жители» / Residents for the yellow pages?
3. **Match-making:** confirm its home is Кафе, or name another space.

Quests in Дом (as the log) need no extra decision if you agree with Q1.

## 9. What was not verified

- Duolingo quests, LinkedIn «My Network», WoW «!» quest markers, ACNH airport, Stardew bus stop and Wizard: from memory, ⬜.
- Rows tagged 🟡 rest on search excerpts of the primary wiki or company blog; the pages were not opened in full.
- Bumble Bizz, Second Life, Habbo, in-game guild halls: not researched in this run.
- No player data of ours; every threshold is a guess to be set before launch.

## 10. Trace

Template: meta-study v0.2.3 (parent integral-synthesis), product mode §10d · Version: v0.1 · Shift check: unknown · Author of the questions and the nine spaces: Aleksandr Konstantinov; study drafted by Evolver, 2026-12-29.
