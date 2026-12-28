---
id: social-network-meta-study
status: "draft, Evolver"
basis: "Sasha's voice request 2026-12-28 13:21 CST; meta-study v0.2.3 (product mode, §10d) with parent integral-synthesis"
date: 2026-12-28
feeds: [f2-13-yellow-pages, f2-14-messenger, f2-15-bulletin-board, A6, A16]
---
# What a social network is, and how it lives inside the village: a meta-study

`Template: meta-study v0.2.3 (product mode §10d, survey mode §10b; parent integral-synthesis) · Version: v0.1 · Shift check: unknown`

> **Status:** research by Evolver (Hark), 2026-12-28. **Kind** (documentation etalon rule 5): the request, the four parts (profile, messenger, feed, shop on the profile) and «a person may share anything, not only professional» are **Sasha's**; the corpus reading, the primitive core, the rules and the recommendation are **Evolver's** *(guess until Sasha confirms)*. Nothing here is a build order: build tasks go only through the roadmap (Autopilot). **Lands in:** sub-facets 2.13 Yellow pages, 2.14 Messenger, 2.15 Bulletin board ([project-map.md](../../../core/project-map.md)); spec rows A6, A16 ([game_launch_spec.md](../../game_launch_spec.md)); the January sketch ([2026-12-28-village-and-module-map.md](../../sketches/2026-12-28-village-and-module-map.md)).
>
> **Reading tags:** ✅ primary page opened in this pass · 🟡 search excerpt of the primary, or a secondary source · ⬜ from memory, verify · **R** = reused from an earlier study in this repo (its own tags hold).

---

## Recommendation in short (for the January roadmap)

1. **No separate «social network» space.** Sasha already crossed out «VILLAGE NETWORK» on the sketch; the corpus agrees (Google+ failed as a destination; Discord, Reddit, Nextdoor live in places). The six primitives below are spread over three **Игра** modules that already exist on the sketch: **Home** (you: profile + shop), **Cafe** (people: directory, Meet, messages), **Вече / Town Hall / Asamblea** (the village: «What happened» feed, hall of fame, forum by module).
2. **Messages are not a place, they are a pocket:** one inbox icon visible on every screen (as on X, LinkedIn, Reddit), opening the one canonical inbox.
3. **One person, one address:** every face or name anywhere opens the same person page (`/:username`); the page carries three verbs: **Write · Meet · Shop**.
4. **Stitching job, not new building:** the social network already exists in pieces (7 profile routes, 2 inbox routes, 2 forum routes, the deeds feed on the Quest Board, a marketplace shop). January work = one address per thing, links between them, per-section visibility, a requests tray. Details in §9 and §12.

---

## 0. In plain sight (§0a)

Before deriving anything, what is simply observed:

| Premise | Tag |
|---|---|
| Every working network has a page per person, a way to reach that person privately, and a stream of what people did. | **observed:** Ellison & boyd's 2013 definition (profiles, articulated connections, streams) ✅ [1]; ActivityPub: every actor MUST have an inbox and an outbox 🟡 [2]; Sasha's own list. |
| People mostly use profiles to **look up people they already met**, not to browse strangers. | **observed:** Lampe, Ellison, Steinfield 2006, survey of 2,000+ students 🟡 [3]. |
| Most real social life online happens in **small places**. | **observed:** Discord, 2025: «90% of all activity on Discord happens in small, intimate servers», average voice call 4 people ✅ [4]. |
| **Our village already has every part, scattered.** Profile routes in `src/App.tsx`: `/profile`, `/profile/:userId`, `/profile/u/:username`, `/u/:username`, `/:username`, `/game/profile/*`, `/game/me/profile`; inboxes `/game/messages` and `/game/collaborate/messages/:userId`; forums `/forum`, `/etalon/forum/:board/:thread`, `/village/forum`; feed `get_village_feed()` on the Quest Board (A16); shop `/game/marketplace/shop`; directory `/game/collaborate/people`, `/community/people`; Meet `/game/meet/*`. | **observed** (repo, 2026-12-28). |
| Sasha crossed out «VILLAGE NETWORK» in the Игра list and wrote «HOME: SELF-KNOWLEDGE, BUSINESS PROFILE, SHOP», «CAFE = MEETING PEOPLE», «ВЕЧЕ: HALL OF FAME, FORUM (BY MODULE)». | **observed** (sketch transcription). |

**Marker «obvious after, absent before»:** the answer to «what else besides feed, profile, messenger, shop?» is **the place** (a bounded space where a group gathers) and **the boundary** (who may see or write). Both are obvious once named, yet absent from Sasha's four parts and from spec row A6. Guarded by hindsight bias: priority only, the test in §8 still decides.

---

## 1. Input

1. **Question:** What is the smallest core of a healthy social network (profile, messages, feed, shop on the profile, and what else), which design of each part works by real metrics, how are its pages stitched and stored, which games embed social life well, and where does it live in the village (sectors → modules → module)?
2. **Already built / decided** (one line each):
   - A6 live 2026-11-21 (#363): Write from a profile and the directory; inbox `/game/messages`; table `player_messages`; open to everyone by default, profile visibility closes it. People Directory unlocked 2026-11-22 (#397).
   - A16 merged 2026-11-22 (#400): «What happened» on the Quest Board: finite, chronological, no counts, «You're up to date», «I see you» tap + optional line (`src/lib/villageFeed.ts`).
   - Meet: one verb for all social contact; any resident may write any other directly, as on X (Sasha 2026-10-28, [game_multiplayer.md](../../game_multiplayer.md) §8).
   - Forum: own module, open writing from v1, Reddit-style voting (Sasha 2026-12-18 23:13 MST, [forum synthesis](../../../core/synthesis/forum-integral-synthesis-2026-12.md) §8).
   - Profile: audience gate (public / friends / communities) + content depth (hidden / minimal / medium / full) (`PublicProfile.tsx`, Day 126).
   - Rule 2.9: No XP, levels or comparing people.
   - Earlier mechanic studies: FB-3 «one written line, never a Like», LI-2 «you both know», CS-1/2 vouch and references (R, [iconic-mechanics/synthesis.md](../iconic-mechanics/synthesis.md)).
3. **Targets** (named only): people actually open other people's pages; a page view leads somewhere (a message, a meeting, a purchase); the network sends people into real life; no weird behaviours (spam, harassment, vanity races).
4. **Sasha's words** (2026-12-28 13:21 CST, voice, from the sketch file): «соцсеть это профиль, это мессенджер, и это какой-то ньюс фид»; the person's shop as part of the profile; the person is free to tell anything in the profile, not only professional. Asked: primitive and core; best profiles by metrics; weird behaviours closed; privacy maybe later; navigation, transitions, database; games with healthy social mechanics (he thinks Twitter and Reddit do messaging fine); how to build it in (separate space, three spaces, or feed elsewhere); for the first 10 days of January.

---

## 2. Corpus with control columns (survey mode §10b)

Control columns are our own rules that earlier work kept failing or protecting: **C1** no vanity counts on people (rule 2.9) · **C2** consent before private contact · **C3** points to real life / real acts · **C4** finite surface (no endless feed). ✓ passes by its own design, ✗ fails, ~ partly.

| # | Exemplar | Kind | Their answer to «what is the social core», one line (D1) | C1 | C2 | C3 | C4 | Relation (D9) | Source (D10) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Ellison & boyd 2013 | theory | profile + public connections + streams of content | – | – | – | – | same (our core starts here) | [1] ✅ |
| 2 | ActivityPub (W3C 2018) | protocol | actor with inbox and outbox; followers, following, liked | – | – | – | – | same, sharper (two boxes) | [2] 🟡 |
| 3 | Twitter / X | network | follow graph + public timeline + DMs; DMs open to anyone by opt-in (2015), strangers land in «Requests» (2017) | ✗ | ✓ | ✗ | ✗ | stronger on messages | [5] 🟡 [6] 🟡 |
| 4 | Reddit | network | the place (subreddit) first, person second; votes on posts; chat | ~ | ⬜ | ✗ | ✗ | stronger on places | ⬜ verify |
| 5 | Facebook | network | real-name profile + friends + News Feed + groups | ✗ | ~ | ~ | ✗ | foil for the feed; R | R [7][8] |
| 6 | LinkedIn | network | professional profile + graph + «open to» + messages | ✗ | ~ | ✓ | ✗ | stronger on profile signals; R | [9] 🟡, R |
| 7 | Instagram | network | grid profile + follow + feed + DMs; shop on profile (2020); optional hidden like counts (2021) | ~ | ✓ | ✗ | ✗ | shop on profile = Sasha's ask | [10] 🟡 [11] 🟡 |
| 8 | Discord | network | small private places (servers) with channels + DMs + voice presence | ✓ | ✓ | ~ | ✓ | stronger on places | [4] ✅ |
| 9 | Telegram | messenger | DMs + groups + channels; username hides phone | ✓ | ~ | ~ | ✓ | different | ⬜ verify |
| 10 | Mastodon | network | chronological, no algorithm; refused quote posts (2018), added them with per-post consent (2025) | ✓ | ✓ | ~ | ~ | stronger on consent | [12] 🟡 [13] 🟡 |
| 11 | Are.na | network | channels of blocks; «connect» instead of like; no likes, no ads, no recommendations | ✓ | – | ~ | ✓ | same spirit | [14] 🟡 |
| 12 | Substack | network | profile + Notes feed + chat + DMs + paid subscription (the person's shop) | ✗ | ~ | ~ | ✗ | profile + shop proven | [15] 🟡 [16] 🟡 |
| 13 | Strava | network | profile + activity feed + kudos + clubs; public by default; privacy zones | ✗ | ~ | ✓ | ~ | warning on privacy | [17] 🟡 [18] 🟡 |
| 14 | Couchsurfing | network | profile + references after a real stay + (former) vouching | ✓ | ✓ | ✓ | ✓ | same; R | R [19] |
| 15 | Nextdoor | network | verified neighbours in one neighbourhood; Kindness Reminder before posting | ✓ | ~ | ✓ | ~ | stronger on civility | [20] ✅ |
| 16 | Sky: Children of the Light | game | strangers are silhouettes; «dual consent»: light candles to see, befriend, then unlock chat step by step | ✓ | ✓ | – | ✓ | strongest on consent | [21] 🟡 [22] 🟡 |
| 17 | Journey | game | two anonymous players, no names, no chat, only a chirp; meet through a shared road | ✓ | ✓ | – | ✓ | social through a shared task | [23] 🟡 |
| 18 | Animal Crossing: New Horizons | game | visit islands (code or friends), letters with gifts; direct messages only between Best Friends | ✓ | ✓ | – | ✓ | home as social space | [24] 🟡 |
| 19 | Death Stranding | game | asynchronous help: your bridges appear in others' worlds; using them sends you a «like» | ~ | ✓ | ~ | ✓ | deeds as the feed | [25] 🟡 |
| 20 | Dark Souls | game | messages only from fixed phrase templates, rated by readers | ~ | ✓ | – | ✓ | constrained speech | [26] 🟡 |
| 21 | Roblox | game | chat only after an age check, within an age band; «trusted connections» via a real-world QR scan | ✓ | ✓ | ~ | – | strongest on safety | [27] 🟡 |
| 22 | World of Warcraft | game | guilds, groups; much play is «alone together» (surrounded by, not with, others) | ~ | ~ | – | – | presence matters | [28] 🟡 |
| F1 | **Google+** (foil) | network | circles + feed as a destination; «90 percent of Google+ user sessions are less than five seconds» | ✗ | ~ | ✗ | ✗ | foil: a network with no place | [29] 🟡 |
| F2 | **Clubhouse** (foil) | network | live audio rooms (their term); peaked 2021, cut over 50% of staff 2023: «harder for many people to find their friends» | ✓ | ~ | ✗ | ✗ | foil: presence only, no profile life, no async | [30] 🟡 |
| F3 | **Strava heatmap 2018** (foil) | network | public-by-default activity aggregated into a world map revealed military bases | – | ✗ | – | – | foil: default-public data | [18] 🟡 |
| F4 | **LinkedIn «who viewed you» + endorsements** (foil) | network | vanity counter; one-click endorsements with no link to skill | ✗ | – | ✗ | – | foil, R | R [9] |

Floor: 22 exemplars + 4 foils (≥ 12 met). Product mode registers (§10d): networks 15, games 7, theory/protocol 2, foils 4.

---

## 3. Dossiers (D2 to D7, compressed)

| # | What does the work (D2) | Brilliant move (D6) | Failure / criticism (D7) | Metric trust (§4) |
|---|---|---|---|---|
| 1 Ellison & boyd | the stream rose, the static profile fell, 2007→2013 | naming the three primitives and their drift | definition chases features | theory, no number |
| 2 ActivityPub | two ordered collections per actor | a person = a page with an inbox and an outbox | federation complexity | spec |
| 3 X | open DMs, filtered by «Requests» | anyone may write, nobody must read: «If you accept, it will go into your inbox» [6] | quote-tweet dunking, harassment | company blog |
| 5 Facebook | feed + real names | real names + one campus at a time (R) | feed harm: 4 weeks off raised well-being 0.09 SD (Allcott 2020, RCT, R) | A (R) |
| 6 LinkedIn | completeness meter, photo | «up to 21x more profile views and 9x more connection requests» with a photo [9] | 21x is correlational, company-stated; endorsements meaningless (R) | C |
| 7 Instagram | grid, shop tab | shop lives on the profile: «browse and buy products directly from a business' Facebook Page or Instagram profile» [10] | hiding like counts «didn't actually change nearly as much» in how people felt or used it [11] | company + press |
| 8 Discord | small invite-only places | social life in groups of ~4 to 15, not in a public feed [4] | moderation of big public servers | company |
| 10 Mastodon | community norms, consent controls | quoting only with the author's consent, revocable [13] | Rochko 2018: quoting «adds toxicity… speak at your audience instead of with the person» [12]; evidence on quotes mixed | design statement |
| 11 Are.na | connect, not like | «there is no such thing as a "like"… instead we have connections» [14] | small, niche | design |
| 12 Substack | profile + paid subscription | the person's shop is the profile's spine; >50% of subscriptions and 30% of paid come from the network [16] | Notes feed is a like-count feed | company |
| 13 Strava | kudos on real workouts | social layer on real acts | privacy zones beatable: attack located homes for 95.1% of moderately active users (USENIX 2018) [18] | A (peer-reviewed) |
| 14 Couchsurfing | references after a real stay | trust from a real meeting; 0.17% negative references (R) | vouching inflated by reciprocity, removed 2014 (R) | A/B (R) |
| 15 Nextdoor | Kindness Reminder | friction before posting: «1 in 5 people who saw Kindness Reminder hit "edit"… 20% fewer negative comments» [20] | engagement dip, accepted on purpose [20] | company test |
| 16 Sky | candle rituals | consent at every step: «before any content is pushed to you, you are asked "do you want to accept?"» (Chen) [22] | slower friend-making | design + interviews |
| 17 Journey | no names, chirp, shared road | remove power and noise so the other person becomes the focus [23] | no lasting tie | design |
| 18 Animal Crossing | island visits, letters | the home is the social space; messages only between Best Friends [24] | real-time chat limited | design |
| 19 Death Stranding | auto-like when your structure helps | the feed is useful deeds; thanks is automatic and extra thanks optional (Kojima) [25] | like counts still exist | design |
| 20 Dark Souls | phrase templates | constrained speech keeps out abuse and crosses languages [26] | trolling messages still rated up | design |
| 21 Roblox | age-banded chat, QR for trusted ties | real-world proof before closeness [27] | face scans raise privacy questions | company |
| 22 WoW | guilds, cities | others' presence has value even without talk: «alone together» [28] | grouping only 30–40% of play | A (logs) |
| F1 Google+ | circles | (none kept) | nothing to do there: sessions under 5 s | company |
| F2 Clubhouse | live audio sessions | (presence) | live-only, no async, no place to come back to [30] | company |

---

## 4. Tautology check, product version (§10d)

1. **Is the result in the input?** LinkedIn 21x: profiles with photos belong to more active members (selection) → C, signal only. Couchsurfing 95% vouched among active members (R): same.
2. **Is it only a company claim?** Discord 90%, Nextdoor 20%, Substack 50%: company-stated, no method → used as direction, never as a target.
3. **Free choice?** Our thresholds in §8 are guesses *(guess, Evolver)*, written before any data, so they can lose.
4. **Adjusted after the fact?** Mastodon reversed on quotes (2018 → 2025) and Instagram split the like-count decision into a setting: both recorded as reversals, not support.

---

## 5. Facets (core question a)

F1 Identity (who is this) · F2 Discovery (how I find people) · F3 Ties (how we are related) · F4 Private contact (how I reach one person) · F5 Broadcast / stream (what happened) · F6 Response (how I acknowledge) · F7 Place (where groups gather) · F8 Exchange (what a person offers: shop) · F9 Boundary (privacy, consent, blocking) · F10 Presence (who is here now) · F11 Bridge to real life.

---

## 6. Best-of (core question b)

| Facet | Best move | From |
|---|---|---|
| F1 Identity | hard-to-fake fields predict ties: «profile fields that reduce transaction costs and are harder to falsify are most likely to be associated with larger number of friendship links» | Lampe et al. 2007 [31] 🟡; LinkedIn photo [9] |
| F2 Discovery | profiles serve looking up people you met; directory + «you both know» | Lampe 2006 [3]; LI-2 (R) |
| F3 Ties | trust from a real meeting (references; QR in person) | Couchsurfing (R), Roblox [27] |
| F4 Private contact | open to all, filtered into Requests; consent unlocks closeness | X [6], Sky [21] |
| F5 Stream | finite, chronological, deeds; useful acts as the content | A16 (ours), Death Stranding [25], Allcott (R) |
| F6 Response | one written line beats a like; «connect» instead of like | Burke & Kraut (R), Are.na [14] |
| F7 Place | small places carry the social life | Discord [4], Reddit ⬜, Nextdoor |
| F8 Exchange | shop on the profile; the person's subscription as spine | Instagram [10], Substack [15] |
| F9 Boundary | consent per item (quotes), private zones, block always | Mastodon [13], Strava [17], X |
| F10 Presence | who is here now, without forcing talk | WoW [28], Discord voice, Animal Crossing online Best Friends |
| F11 Bridge | the network exists to meet offline / help in the world | Nextdoor [20], Couchsurfing (R), Lampe 2006 |

---

## 7. Primitive core (core question c)

**Organizing sentence** *(guess, Evolver)*: **A social network is people with an address each, two boxes per person (what I put out, what is addressed to me), ties between people, places where they gather, and a boundary on every item.** Feed, messenger, profile and shop are not extra parts; they are views of these.

| # | Primitive | One line | Facets | Rebuilds (best-of) |
|---|---|---|---|---|
| P1 | **Person** | one address, one page; the page is whatever the person chooses to show (self-knowledge, work, life, shop) | F1, F2 | Lampe 2007, LinkedIn photo, Ellison & boyd profile |
| P2 | **Outbox** | what I do and offer: deeds, posts, shop items; others' outboxes merged = the **feed**; my offers on my page = the **shop** | F5, F8 | A16, Death Stranding, Instagram/Substack shop |
| P3 | **Inbox** | what is addressed to me: messages, «I see you», requests, invitations = the **messenger** | F4, F6 | X Requests, FB-3 written line |
| P4 | **Tie** | a relation both people agreed to, visible and walkable («you both know») | F3, F2 | Couchsurfing references, LI-2, Roblox QR |
| P5 | **Place** | a bounded space where a group gathers and talks next to a thing (village, space, module forum, event) | F7, F10 | Discord, Reddit, Nextdoor, forum FP1 |
| P6 | **Boundary** | who may see each item and who may write to me; block in one tap | F9 | Sky dual consent, Mastodon quote consent, Strava zones, our audience gate |

**Gate:** every best-of row in §6 is rebuilt by at least one primitive (F10 presence = P5 a place showing who is in it; F11 bridge = P4 ties born offline + P2 deeds done offline). **Cut, with reasons:** follower counts, like counts on people, «who viewed you», one-click endorsements (rule 2.9, F4 foil); infinite algorithmic feed (Allcott, Google+); live-only sessions without async (Clubhouse).

**Sasha's four parts mapped:** profile = P1 (+ P6 per section) · messenger = P3 · feed = P2 merged over P5 · shop = P2 shown on P1. **What else:** P4 ties, P5 places, P6 boundary.

---

## 8. Ranked rules with failure conditions (written before any data)

Ranked by: most grounded, fewest free choices, cheapest to check first. Thresholds are *(guess, Evolver)*.

| # | Rule | Why (premise tag) | Failure condition | Serves |
|---|---|---|---|---|
| **R1** | **One person, one address, one page.** Every face and name in the game links to `/:username`; the page has **Write · Meet · Shop**; all other profile routes redirect. | observed: 7 profile routes today; X / LinkedIn / Reddit: name → profile → message | Fails if, 30 days after launch, fewer than 1 in 4 weekly active residents opened another resident's page in a week, or fewer than 1 in 10 page views led to Write, Meet or Shop. | A6, 2.13 |
| **R2** | **The page is the person's own, with a fixed spine and free sections.** Spine: photo, name, village, one line, «Open to», shop. Then any sections they want (work, life, practice, art), each with its own audience (everyone / village / ties / only me). | observed: Lampe 2007 (hard-to-fake fields → ties), LinkedIn photo (C); Sasha: «may share anything» | Fails if the median resident page has no photo or no «Open to» after 30 days, or if residents with photo + «Open to» get no more Writes than those without. | A6, Home |
| **R3** | **Anyone may write anyone; strangers land in Requests.** First message from someone you have no tie with waits in a Requests tray (accept / not now, silent); block and report one tap; a kindness check before sending a flagged text. | observed: X 2015 + 2017 [5][6]; Nextdoor [20]; Sky [22]; Sasha's open village decision kept | Fails if more than 1 in 20 first messages are reported or blocked, or if fewer than half of Requests are ever opened. | A6, 2.14 |
| **R4** | **The feed is deeds, finite, chronological, scoped to the place, with no counts on people.** Keep A16 as is; add only new deed kinds (quest closed, circle happened, shop item added); talk goes to the forum, not the feed. | observed: Allcott RCT, Burke & Kraut (R); Instagram Daisy: hiding counts didn't hurt use [11]; Death Stranding | Fails if, after 4 weeks, fewer than 1 in 5 feed views leads to opening a person or an object (the feed is read but sends nowhere). | A16, Вече |
| **R5** | **Talk lives next to a thing.** Discussion attaches to a place or object (module forum, quest, event, shop item), never to a free-floating wall. Score ideas, never people (forum votes stay on posts; no per-person totals). | observed: Discord 90% small places [4]; forum FP1; game_multiplayer «shared goal first» | Fails if more than half of threads end up in a catch-all «general» board after 4 weeks. | 2.15, forum |
| R6 | **Private by default where it can hurt:** location finer than the village, contacts and schedule are visible to ties only unless the owner opens them. | observed: Strava 2018 [17][18] | Fails on the first report of a resident located against their will. | privacy |
| R7 | **Ties are born from real meetings.** A tie forms by mutual Connect, or by both confirming «we met» after a Meet; «you both know» shows on pages. | Couchsurfing (R), Roblox QR [27], Lampe 2006 | Fails if fewer than 1 in 3 new ties after Meet launches come with a confirmed meeting. | Cafe |

---

## 9. Navigation: how the pages stitch (stitching rules)

Observed pattern across X, Reddit, LinkedIn, Instagram *(⬜ from use; obvious in plain sight)*: **item → person → private message**, and **item → place**, each one tap, with back always visible.

| From | Tap | Goes to | Rule |
|---|---|---|---|
| any face / name (feed, forum, hall of fame, directory, chat header, shop item) | face | person page `/:username` | N1 one address |
| person page | Write | the thread with that person in the one inbox (or the Requests tray if no tie) | N2 |
| person page | Meet | the Meet invitation (Café §5: Open to + one-line note) | N2 |
| person page | Shop | the person's shop section (`/:username/shop`) → item → buy | N2 |
| feed item | the deed | the object (quest, shop item, circle, thread) | N3 every item opens its object |
| forum thread | module name | the module (its layers) | N3 |
| everywhere | inbox icon with unread dot | `/game/messages` (the only inbox; `/game/collaborate/messages` redirects) | N4 one pocket |
| everywhere | back | «always visible where to return» (Sasha 13:21) | N5 |

**Three-step map** (Sasha: sectors → modules → module): Игра → Cafe → *a person page* is a fourth depth only for people; a person page always shows the way back to where you came from, plus «Cafe».

---

## 10. Database shape (what to store, not code)

Actor-centred, after ActivityPub [2], kept in the tables we already have:

| Primitive | Store (existing → add) |
|---|---|
| P1 Person | `profiles` (+ `username`, audience, content depth) → **add** `profile_sections` (owner, kind, title, body, media, position, audience) for free sections |
| P2 Outbox | deeds via `get_village_feed()` (A16), forum posts (`ForumStore`), marketplace products → **one read model** `person_page(username)` that assembles spine + sections + shop + recent deeds, visibility applied in the database, never in the UI |
| P3 Inbox | `player_messages` → **add** a thread state per pair: `requested / accepted / blocked` (Requests tray), and `blocks` |
| P4 Tie | `connections` (pending / accepted) → **add** `met_at` (confirmed meeting) |
| P5 Place | village, spaces, forum boards, events → every post / deed carries its place id |
| P6 Boundary | audience on every row that can be shown; checked in RPC / RLS (as `can_message_player` does today) |

**Feed computation:** at village size, merge on read (one query, newest first, limit) is enough; Twitter's fan-out-on-write was built for 150M users and 300k timeline reads per second [32] 🟡 and is not needed now *(guess, Evolver: revisit at many villages)*.

---

## 11. Games that embed healthy social life (part 4 of the ask)

| Game | Healthy move | What we take |
|---|---|---|
| Sky | dual consent; chat unlocked by trust | Requests tray; closeness grows by mutual acts (R3, R7) |
| Journey | no names, no chat; the shared road makes the bond | meet through a shared quest first (Meet categories) |
| Animal Crossing | the home is where people visit; letters; messages only among Best Friends | Home as the social space; letters as slow messages (later) |
| Death Stranding | useful deeds appear in others' worlds; thanks is automatic | deeds feed + «I see you» (A16, kept) |
| Dark Souls | speech from templates | starter lines for first messages (Cafe note) |
| Roblox | real-world proof (QR) before closeness; age bands | «we met» confirmation (R7) |
| WoW | presence of others matters even without talk | «who is in the village now» (Meet phase 1) |

Twitter and Reddit messaging, Sasha's guess: confirmed for X (open by opt-in, strangers filtered into Requests) [5][6]; Reddit ⬜ not verified in this pass.

---

## 12. Recommendation: where it lives in the village

**Answer to «separate space, three spaces, or feed elsewhere»: three existing modules + one pocket.**

| Sector → module | What lives there | Social primitives |
|---|---|---|
| **Игра → Home** | your page as others see it: spine, free sections, self-knowledge (what you made public), business profile, **shop**; edit in place | P1, P2 (offers), P6 |
| **Игра → Cafe** (= meeting people) | directory (yellow pages 2.13: people and shops, filters, «you both know»), Meet now / this week, invitations, **who is here now** | P4, P5 presence, entry to P3 |
| **Игра → Вече / Town Hall / Asamblea** | **«What happened»** (A16 feed, village-wide), hall of fame, forum by module | P2 merged, P5 |
| **Pocket (every screen)** | inbox icon → one inbox with Requests tray | P3 |
| **Each module, all sectors** (layer «contribute» and «hall of fame») | the module's own slice of the feed and its forum board | P5 (talk next to a thing) |

**Why not a separate social space:** a network with nowhere to go is Google+ (sessions under 5 s); Discord, Reddit, Nextdoor and Animal Crossing put social life in places and homes; Sasha crossed out «VILLAGE NETWORK». **Why not only the feed elsewhere:** the person page and the inbox must be reachable from everywhere, so they are an address and a pocket, not a space.

**First 10 days of January, in order of dependency** (for the roadmap; not a build order):
1. One address: `/:username` canonical, every face links there, other profile routes redirect (R1).
2. Person page spine + Write · Meet · Shop; shop section from the marketplace (R1, R2).
3. Free sections with per-section audience (R2, R6).
4. One inbox + Requests tray + block (R3).
5. Feed: «What happened» shown in Вече; module slices; new deed kinds as they exist (R4).
6. Directory in Cafe with «you both know» (R7, LI-2).

---

## 13. Decisions for Sasha (3)

1. **Where does «What happened» live:** Quest Board (A16 today) or **Вече**? *Recommendation:* **Вече** as the village's square (feed + hall of fame + forum together), with one line on Home's next step («3 new deeds in the village»: a pointer, not a count of people). Confidence: medium.
2. **Requests tray for strangers:** keep writing open to all (your 2026-10-28 decision) **and** put first messages from people without a tie into Requests, as X does? *Recommendation:* **yes**; it keeps «any resident may write any other» and protects inboxes. Confidence: high.
3. **Tie type:** only mutual **Connect** (today's `connections`) or also one-way **Follow**? *Recommendation:* **mutual Connect only** while there is one village (the feed is village-wide, so nobody needs Follow); add Follow when a second village opens. Confidence: medium.

---

## 14. What was not verified

- Reddit (profiles, chat), Telegram, EVE Online: from memory ⬜, not opened; EVE dropped from the corpus.
- Most network facts are 🟡 search excerpts of the companies' own pages; opened in full: Ellison & boyd 2013 preprint, Discord «Thank You for Ten Years», Nextdoor Kindness Reminder post.
- Company metrics (Discord 90%, LinkedIn 21x, Nextdoor 20%, Substack 50%) have no published method.
- All thresholds in §8 are guesses written before data.
- No usage data from our own village was read for this study.

---

## Sources

1. Ellison, N. B. & boyd, d. (2013). «Sociality through Social Network Sites», *Oxford Handbook of Internet Studies*, pp. 151–172, preprint: https://www.danah.org/papers/2013/SocialityThruSNS-preprint.pdf ✅
2. W3C, *ActivityPub*, Recommendation 2018-01-23: https://www.w3.org/TR/activitypub 🟡
3. Lampe, Ellison, Steinfield (2006). «A Face(book) in the Crowd: Social Searching vs. Social Browsing», CSCW: https://websites.umich.edu/enicole/lampe_et_al_2006.pdf 🟡
4. Discord, «Thank You for Ten Years», 2025-05-13: https://discord.com/blog/thank-you-for-ten-years ✅
5. Twitter, «Easier than ever to have private conversations», 2015-04-20: https://blog.x.com/en_us/a/2015/easier-than-ever-to-have-private-conversations 🟡
6. The Verge, «Twitter now filters DMs from people you don't know», 2017-05-30: https://www.theverge.com/2017/5/30/15713906/twitter-filter-other-inbox-direct-messages 🟡
7. Allcott, Braghieri, Eichmeyer, Gentzkow (2020), *AER* 110(3) (R: [games/facebook.md](../iconic-mechanics/games/facebook.md) [12])
8. Burke & Kraut (2016), *JCMC* 21(4) (R: [games/facebook.md](../iconic-mechanics/games/facebook.md) [11])
9. LinkedIn, «LinkedIn Profile Photo Tips», 2017-03-14: https://www.linkedin.com/blog/member/product/linkedin-profile-photo-tips-introducing-photo-filters-and-editing 🟡; foils R: [games/linkedin.md](../iconic-mechanics/games/linkedin.md)
10. Meta, «Introducing Facebook Shops», 2020-05-19: https://about.fb.com/news/2020/05/introducing-facebook-Shops 🟡
11. The Verge, «What Instagram really learned from hiding like counts», 2021-05-27: https://www.theverge.com/2021/5/27/22456206/instagram-hiding-likes-experiment-results-platformer 🟡
12. Rochko 2018 quoted in *Social Media, Ethics, and Automation*, §17.7: https://social-media-ethics-automation.github.io/book/bsky/ch17_harassment/08_design_example_quoting.html 🟡
13. Mastodon blog, «Introducing quote posts», 2025-09-11: https://blog.joinmastodon.org/2025/09/introducing-quote-posts 🟡
14. Are.na Help, «Connections»: https://help.are.na/docs/getting-started/connections 🟡; Are.na home: https://www.are.na/ 🟡
15. Substack Support, «What is the difference between Notes and Chat?»: https://support.substack.com/hc/en-us/articles/18791701372180 🟡
16. The Hollywood Reporter, «Substack… Top 5M», 2025-03-11: https://www.hollywoodreporter.com/business/business-news/substack-number-subscribers-video-trump-1236158048/ 🟡
17. Future of Privacy Forum, «If You Can't Take the Heat Map», 2018-01-31: https://fpf.org/2018/01/31/if-you-cant-take-the-heat-map-benefits-risks-of-releasing-location-datasets 🟡
18. Hassan et al., «Analysis of Privacy Protections in Fitness Tracking Social Networks», USENIX Security 2018: https://www.usenix.org/system/files/conference/usenixsecurity18/sec18-hassan_0.pdf 🟡
19. Couchsurfing dossier (R: [games/couchsurfing.md](../iconic-mechanics/games/couchsurfing.md), Lauterbach et al. 2009)
20. Nextdoor, «Announcing Our New Feature to Promote Kindness in Neighborhoods», 2019-09-18: https://blog.nextdoor.com/2019/09/18/announcing-our-new-feature-to-promote-kindness-in-neighborhoods ✅
21. PC Gamer, «"Nobody is born toxic"…», 2024-03-28: https://www.pcgamer.com/games/mmo/nobody-is-born-toxic-says-journeys-creative-director-while-preparing-to-launch-the-kindest-mmo-on-pc 🟡
22. TheGamer, «Interview: Jenova Chen On How Sky… Became Safe», 2024-07-25: https://www.thegamer.com/sky-children-of-the-light-interview-jenova-chen-online-gamers-friendly/ 🟡
23. Game Developer, «A Personal Journey: Jenova Chen's Goals for Games», 2012-05-18: https://www.gamedeveloper.com/design/a-personal-journey-jenova-chen-s-goals-for-games 🟡; The Verge 2022-03-13: http://www.theverge.com/2022/3/13/22972989/journey-10-year-anniversary-multiplayer-jenova-chen-austin-wintory 🟡
24. GameSpot, «How To Add Friends In Animal Crossing: New Horizons», 2020-03-20: https://www.gamespot.com/articles/how-to-add-friends-in-animal-crossing-new-horizons/1100-6475182 🟡
25. Famitsu, «Long-Distance Empathy: An Interview with Hideo Kojima», 2019-11-01: https://www.famitsu.com/news/201911/02185866.html 🟡
26. GamesBeat, «How did Dark Souls II's in-game message system affect player behavior?», 2014-09-01: https://gamesbeat.com/how-did-dark-souls-iis-in-game-message-system-affect-player-behavior/ 🟡
27. Roblox, «Roblox Requires Age Checks for Communication», 2025-11-19: https://about.roblox.com/newsroom/2025/11/roblox-requires-age-checks-limits-minor-and-adult-chat 🟡; «Age-Based Communication», 2025-07-17: https://about.roblox.com/newsroom/2025/07/advancing-safety-on-roblox-with-age-based-communication 🟡
28. Ducheneaut, Yee, Nickell, Moore (2006). «"Alone Together?"», CHI: https://nickyee.com/pubs/Ducheneaut,%20Yee,%20Nickell,%20Moore%20-%20Alone%20Together%20(2006).pdf 🟡
29. Google, «Project Strobe», 2018-10-08: https://www.blog.google/technology/safety-security/project-strobe 🟡
30. Clubhouse founders' email, 2023-04-27: https://blog.clubhouse.com/april-27-2023/ 🟡
31. Lampe, Ellison, Steinfield (2007). «A Familiar Face(book)», CHI, doi:10.1145/1240624.1240695 (summary in boyd & Ellison 2007, JCMC: https://academic.oup.com/jcmc/article/13/1/210/4583062) 🟡
32. High Scalability, «The Architecture Twitter Uses to Deal with 150M Active Users…», 2013-07-08: https://highscalability.com/the-architecture-twitter-uses-to-deal-with-150m-active-users 🟡

---

## changes
- v0.1 (2026-12-28, Evolver): born on Sasha's voice request 2026-12-28 13:21 CST; first run of meta-study product mode (v0.2.3 §10d). Nothing built, no issues opened, `src/` untouched.

`Template: meta-study v0.2.3 (parent integral-synthesis) · Version: v0.1 · Shift check: unknown`
