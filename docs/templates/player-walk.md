---
protocol: etalon/v1
id: player-walk
button: "«Пройти игру как игрок»"
version: 1.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: calibration
etalon: "The whole site walked station by station as a player, every break, ugliness, dead end and drift from what we wanted written so that the best fixes are obvious and ready to build"
calibration: "Every station is reached by taps from the one before; every finding quotes what was seen, names the etalon line it breaks and the root cause it belongs to; the backlog fixes the most findings per unit of work, first-minutes first"
attunement: "Walk as a stranger, record like an engineer, rank like an owner"
input: "The live site (findyourtoptalent.com) at one frozen bundle, the player path map (§2), the etalon lines of each station (GoBY, roadmap row contracts, module-form, cult-icon), the personas (§4)"
output: "One walk folder: station cards, findings table (CSV), root-cause clusters, experience arc, scores, and an issue-ready backlog ranked by value per effort; a one-screen report to Sasha"
examples: []
feeds: [qa-pass, roasting, honest-judge]
shift: "Craft (nearest 115)"
summary: "Player walk («Пройти игру как игрок»): the whole site walked step by step as a player, as several personas, at phone and desktop, in EN/RU/ES. Wizard P1–P9 (freeze → map → walk → station cards → seven lenses → clusters and root causes → experience arc and cult coherence → ranked backlog → report and recalibrate). Child of calibration; it grew out of calibration §6 (outsider charter) and the skill scout-playtest-review. Output is built for implementation: one finding = one row, one root cause = one fix, one fix = one issue-ready spec."
status: "draft v1 (2026-12-28, Evolver, on Sasha's ask 09:08 MST)"
when:
  - task: "Walk the whole live site (or a large part of it) as a player and find what is broken, ugly, confusing, off-intent or off-cult, recorded so that the improvements can be built optimally"
    at: "after a big build wave, before any announcement, and whenever Sasha says the site feels wrong"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Player walk: the whole site, step by step, as a player («Пройти игру как игрок»)

*Born 2026-12-28 on Sasha's words (09:08 MST, after the December plan closed 43/43): «THE WEBSITE IS A MESS NOW. Наш следующий шаг - тебе проходить игру, и делать полный анализ что сломалось, что выглядит ужасно, где сломан путь пользователя, где usability плохой, где сбилось то что мы хотели получить, цельная культовость и вообще опыт игры… сделай из него эталон который отсматривает весь сайт пошагово, тестируя его как ИГРОК. И записывает результаты максимально полезно для того, чтобы потом оптимально внедрять оптимальные улучшения.» Grown from [calibration.md](./calibration.md) §6 (outsider charter) and the skill `scout-playtest-review` (patterns log 2026-10-28 → 2026-11-27). Evolver draft.*

## Meta-description
- **Level / parent:** L2 · Craft · parent: [calibration.md](./calibration.md) (this is its E4 «outsider measure» run over the whole site, not one feature)
- **Siblings:** [qa-pass.md](./qa-pass.md) (machine checks of one screen; §16 checks are reused here), [roasting.md](./roasting.md) (critique of an artifact), [honest-judge.md](./honest-judge.md) (done or not, per row)
- **Why a separate etalon:** the judge asks «is this row done?», qa-pass asks «does this screen meet its spec?». Neither asks «is the game, walked end to end, good?». A site can be 43/43 done and still be a mess: every part passed alone, the whole was never walked.
- **What emerges:** an honest picture of the game as a player lives it, and a backlog where each item fixes a root cause, not a symptom
- **Version:** v1.0 · 2026-12-28

### Awakened holon: four fields (§6a)
- **Input:** the live site at one frozen bundle; the path map §2; etalon lines per station; personas §4.
- **Output:** walk folder §8 (station cards, findings CSV, clusters, arc, scores, ranked backlog) + report §10.
- **Examples:** pending (first run: walk 2026-12-28)
- **Place:** child of calibration (E4, whole site); feeds qa-pass (new specs), roasting, honest-judge (rows re-opened by the walk).

---

## 0. Wizard
| Step | Do | Output | Gate |
|---|---|---|---|
| **P1 Freeze** | Record date, time (MST), bundle hash from the served HTML (`assets/index-*.js`), languages, viewports. Everything below is about this build | header of README | hash written; a publish during the walk restarts the stations it touched |
| **P2 Map** | Take the path map §2. Add every route a player can reach by taps (nav, buttons, pins, links) that is not on it; list routes from `App.tsx` no tap reaches (orphans) | map table with station ids | every station has an id, an entry tap and an etalon line (or «missing etalon») |
| **P3 Walk** | Run the personas §4 in parallel sessions, each walking its slice of the map in order, only by taps. Fill a station card §3 per station at once (persist per station) | station cards | every station reached by tap or written «unreachable from S-x»; no typed URL except S0 and orphans |
| **P4 Lenses** | Score each station on the seven lenses §5, 1–5, each score with a quoted finding | scores table | a score with no quote is deleted |
| **P5 Findings** | One finding = one row in `findings.csv` (§3.2 columns), severity §6 | CSV | every row has station, quote, evidence, etalon line |
| **P6 Clusters** | Group findings by root cause (§7): the one thing that, fixed once, removes many rows. Name the drift from intent per cluster | clusters.md | ≥80% of Major+ rows sit in a cluster; each cluster names its fix level (calibration §5) |
| **P7 Arc and cult** | Draw the experience arc (feeling per station, −2…+2, where it drops) and judge cult coherence §5 lens 6 across the whole walk | arc in README | the three deepest drops are named with their station |
| **P8 Backlog** | Rank clusters by value per effort §9; write each top item as an issue-ready spec (contract line, files if known, RU/EN/ES copy, acceptance checks, builder fit) | backlog.md | top 10 are buildable without asking; each has a re-walk check |
| **P9 Report and recalibrate** | One-screen report to Sasha §10. Append new recurring deviations to calibration §11 and new checks to qa-pass §16 candidates; Library of results line here | report, trace line | fixes enter the roadmap only through it (APPROVAL: build tasks only through the roadmap) |

Short form («быстрый проход»): P1 → P3 for the first-minutes slice only (S0–S6) → P5 → P8 top 5.

## 1. Essence
**Walk it as they will, record it as we will fix it.** A stranger only meets what taps lead to; so the walk goes by taps. A fixer needs the cause, not the symptom; so every finding climbs to its root cause, and every root cause becomes one fix ranked by how much of the player's experience it repairs per unit of work.

## 2. Player path map (stations, v1, 2026-12-28; extend in P2)
Order = the order a new player meets them. Etalon lines: GoBY = [game_of_being_you.md](../02-strategy/game_of_being_you.md); rows = December table in [roadmap.md](../02-strategy/roadmap.md) and [row-contracts-2026-12.md](../02-strategy/row-contracts-2026-12.md).

| Id | Station | Entry (tap from) | What the player should get (intent) |
|---|---|---|---|
| S0 | Arrival `/` from a shared link (cold, no state) | typed / link | in 3 s: what this is, that it is for me, one door (GoBY §25.12 three-second test) |
| S1 | Title / PRESS START | S0 | a threshold that feels like entering a world |
| S2 | Intro (timed; Skip visible) | S1 | the myth in under a minute; never trapped |
| S3 | Entrance / portal → path choice (Faster / Guided) | S2 | one clear next move |
| S4 | Top talent reveal entry (stop at paste screen; a reveal is a paid AI call) | S3 | trust: I know what will happen and how long |
| S5 | Village map (pins, mist, animation, reduced motion) | S3/S4 | a living place I want to explore; pins readable and tappable |
| S6 | Reception / first place | S5 | where I am, what I can do here, how to go back |
| S7 | Town Hall + Hall of Fame | S5 pin | the place exists and is honest when empty |
| S8 | Collectives beach house | S5 pin | same |
| S9 | Waterfall / chest | S5 | a reward moment |
| S10 | Stone (`/game/stone`) | S5 | one stone, one act |
| S11 | Café / Meet (`/game/meet`) | S5 | see others, a social moment |
| S12 | Forum (`/village/forum`) | S5 | a conversation place |
| S13 | Learn: Today, Courses, Skill trees, Book, Library | nav | learning that feels like the same game |
| S14 | Grow courses (`/grow/*`) incl. course intro / outro | S13 or nav | one course opened, one lesson started |
| S15 | Equilibrium (`/equilibrium`, clock, crown) | nav | the daily instrument, calm and clear |
| S16 | Quest Board / Journey / Next move | nav | always one next move |
| S17 | Me: profile, zone of genius, mission, settings | nav | my character, remembered |
| S18 | Marketplace / Collaborate / Messages | nav | the economy and the people layer |
| S19 | Sign in / sign up / reset (look only, never create) | any gate | the gate explains why and returns me where I was |
| S20 | Language switch EN → RU → ES on S0, S5, S13, S15 | header | every word switches; no raw keys |
| S21 | Edges: 404, unknown slug, back button, reload mid-flow | any | nothing drops me into a wrong place |
| S22 | Orphans: routes no tap reaches (from P2) | typed | decide: wire in, redirect, or retire (a question to Sasha, not a silent delete) |

Signed-in only stations (S6–S18 again as the Evolver test account): Home, saved character, level, quests, what remembers me.

## 3. Records (built for implementation)
### 3.1 Station card (one file per station: `stations/S<id>-<slug>.md`)
```
Station: S5 Village map · URL as reached · reached by: tap «Enter village» on S3
Persona · viewport · language · account · bundle hash · time MST
Expected (intent + etalon line): …
Saw (in order, exact quoted text): …
Seconds to understand where I am: … · taps to the next move: … · next move obvious? yes/no
Feeling −2…+2 (one word why): …
Seven lenses 1–5 with one quote each (§5)
Findings (ids → findings.csv)
What works here (keep it): …
Screenshots: file names
```
### 3.2 findings.csv columns (one row per finding; machine-readable so a builder or script can filter)
`id, station, persona, viewport (390/1440), lang, account (guest/evolver), lens (works/looks/path/usability/intent/cult/experience), severity (blocker/major/minor/polish), reach (how many stations or personas show it), expected, saw (quote), why it matters to a player, etalon line (E-level + file §, or missing etalon, or taste), cluster id, fix (one line), fix level (code/spec/canon), builder fit (claude/codex/lovable), effort (S/M/L), evidence (screenshot), observed@ (390/1440/code), row (December row it reopens, if any)`
A row without a quote or evidence is deleted. Duplicates across personas are merged into one row with higher reach.

## 4. Personas (each a separate parallel session; all read-only)
| P | Who | How | Slice |
|---|---|---|---|
| A | **Stranger on a phone at night**: founder, tired, one hand, 5 minutes, came from a LinkedIn link, knows none of our words | guest, fresh state, 390 via harness or local Playwright (calibration §10 rule 2) | S0 → S12, then S20 on S0/S5 |
| B | **Stranger on a laptop**, curious, 15 minutes | guest, fresh state, 1440 | S0 → S22 in order (the full map) |
| C | **Player with a character** (day 3 return) | Evolver test account `alexanderkonst+evolver@gmail.com`, desktop; verify «Evolver AI» first; never Sasha's account | S5 → S18 signed-in: what remembers me, what is new, one next move |
| D | **Russian / Spanish speaker** | guest, 390 and 1440, RU then ES | S0–S6, S13, S15, S20 |
| E | **Adversary / edges**: keyboard only, reduced motion, back, reload, slow network, unknown slugs | guest, 1440 | S1, S2, S5, S15, S19, S21 + qa-pass §16 sweep |
Guest and signed-in find different things (calibration §6): always both.

## 5. Eight lenses (score 1–5 per station; 1 blocks, 3 works but confusing, 5 best in class)
1. **Works** — does it load, respond, finish; console errors, broken images, stuck «loading» over 8 s (qa-pass §16.6, 16.9).
2. **Looks** — craft: alignment, spacing, contrast, art quality, consistency of type and color; does it look made by one hand; anything that looks cheap or unfinished.
3. **Path** — reached by tap? one obvious next move? a way back? dead ends, loops, gates without reason; taps and seconds from arrival.
4. **Usability** — Nielsen's ten condensed (status, words of the player, exit, consistency, error prevention, recognition), 44 px targets, control over control, text under the Chat launcher, language completeness (qa-pass §16).
5. **Intent** — distance from what we wanted: the row contract, GoBY line, module-form §12, Sasha's verbatim words on the row. Quote both: «wanted: … / got: …». Drift is the most valuable finding: a screen can work and look fine and still miss the point.
6. **Cult** — coherence of the world across stations: one myth, one voice, one visual language, rituals that feel like rituals, icons as small art objects ([cult-icon.md](./cult-icon.md)), nothing generic SaaS; would a player tell a friend about this place; would they want the T-shirt.
7. **Experience** — what the player feels in the first 3 minutes and at each station; is there an «aha»; does an action have a visible consequence; what pulls them back tomorrow. Label each claim `observed` or `my guess; needs a human` (scout-playtest-review step 4).
8. **Jobs bar** (Sasha, 2026-12-28 09:24 MST: «Что я точно знаю это то что я хочу продукт который бы одобрил бы Стив Джобс. Пока что он бы разругался.»): would he ship this station as it is? Focus (what can be removed), one obvious move, craft in the parts nobody sees, the whole experience end to end. Score 1–5 with the one thing he would cut or demand. Calibration in [interface-etalon.md](./interface-etalon.md) §3a; since 2026-12-28 10:38 CST the whole bar is [quality-bar.md](./quality-bar.md) (score the eleven filters there; station result = pass / not yet + lowest filter).

**Calibrate against a reference page** (Sasha, 2026-12-28 09:25–09:26 MST: «…нам нужен фокус на редизайн. А для этого эталон страницы которая проходит наш фильтр… А для этого ее нужно создать. А для этого нужен эталон.» · «Чтобы при проходах делать калибрацию. Иначе не с чем калибровать»). Once a reference page exists that passes the Jobs bar, every station card adds one line: «vs reference: what differs (grammar, shell, art, words, states)». Until it exists, the Looks, Cult and Jobs scores are judged against the canon only and marked so.

## 6. Severity (one scale: qa-pass §13)
Blocker (first-use path cannot finish; core-flow canon broken; control covered) · Major · Minor · Polish. Weight for ranking: Blocker 8, Major 4, Minor 2, Polish 1. Earlier stations weigh more: S0–S6 ×2 (first minutes decide whether there is a second visit).

## 7. Clusters and root causes (P6)
- Ask of each finding «why?» until the answer is something one change fixes (a shared component, a missing rule, a canon gap, a builder habit). That is the cluster.
- Typical roots seen before (calibration §11): a shared header or launcher; i18n wired in en only; a place built alone without the world's shell; empty states that apologise; gates with no return; art from different hands.
- Each cluster: id, name, root cause in one sentence, findings it removes (ids, count, Σ weight), fix level (calibration §5: code / spec / canon question to Sasha), drift from intent in one line, re-walk check.
- A cluster whose fix changes a core flow (title, intro, reveal, themes, entry) is marked **core flow**: design to the bar is allowed during the leave (approval 2026-12-19 02:55), meaning and copy of the reveal untouched, before/after kept.

## 8. Walk folder (persist each piece at once)
`docs/02-strategy/player-walk/<YYYY-MM-DD>/`
- `README.md` — P1 freeze header, map with reach status, scores table (station × lens), experience arc, cult verdict, top clusters, link to backlog
- `stations/S<id>-<slug>.md` — station cards
- `findings.csv` — all findings (§3.2)
- `clusters.md` — §7
- `backlog.md` — §9, issue-ready
- screenshots: named `S<id>-<persona>-<viewport>-<lang>.png`; store outside the repo if large, link them
Private data never enters the repo (no real player names, emails, account screenshots with personal data).

## 9. Ranking and backlog (P8)
`value = Σ(severity weight × station weight) of the findings the cluster removes × reach factor (personas affected / 5 + 1)`; `effort` S=1, M=3, L=8; rank by value / effort. Ties: earlier station first; then the cluster that most raises the Cult lens.
Buckets: **Now** (anything that breaks S0–S6 or a Blocker anywhere) · **Next** (Major clusters) · **Later** (Minor, Polish batched by screen).
Each backlog item, issue-ready: contract «Когда · Было: мог · Стало: могу»; root cause; findings removed (ids); files/components if known (else «builder finds»); every new player-facing line in EN/RU/ES; acceptance checks (what a re-walk must see, at 390 and 1440); builder fit (Claude: visual and heavy; Codex: code and tests; Lovable: one screen or one function); a qa-pass spec to add for Major+.
The backlog is a proposal for the roadmap; it is built only after it enters the roadmap (APPROVAL_PREFERENCES: build tasks only through the roadmap).

## 10. Report to Sasha (one screen, Russian, plain, no PR words)
1. Verdict in one sentence. 2. Experience arc in one line (where it lifts, where it falls). 3. Top 5–7 root causes, each: what a player meets, why it matters, what one fix does. 4. Scores: one line per lens across the site (avg 1–5). 5. What works (keep it). 6. Questions only Sasha answers (canon, taste, orphans to retire). Link to the walk folder.

## 11. Agent charter (copy into every browser task of the walk)
- Read-only. No payments, messages, sign-ups, deletes, form submits that write data. Stop at the reveal paste screen (paid AI call).
- Move only by taps from the previous station; a typed URL only for S0 and orphans. If you cannot reach the next station by tap, write «unreachable from S-x» and go on by URL, marking it.
- Quote exact visible text; screenshot every station; note seconds to understand the screen and taps to the next move.
- Waits: 30 s on any «Loading» before calling a hang; never reload a reveal.
- Phone width only through the harness page or local Playwright; say which. Never append params to a presigned URL.
- Persist each station card the moment it is filled; return the cards as text.
- If you loop more than twice on one step, record the blocker and move to the next station; never ask the user.
- Report «not checked» for anything not reached. Your «works» is a claim; the evidence is the screenshot.

## 12. Intervals
Full walk: after every big build wave and before any announcement. Re-walk of touched stations: after each fix wave (the backlog's acceptance checks). The first-minutes slice (S0–S6): weekly while the site is changing daily.

## 13. Anti-patterns
Walking by typed URLs. Judging from code. Counting symptoms instead of causes. A backlog of 80 equal items. Scores with no quotes. «Looks bad» without what and where. Fixing during the walk. Dropping what works. A finding about intent with no etalon line quoted.

## Genealogy
| Source | Date | Contributed |
|---|---|---|
| Sasha, 2026-12-28 09:08 MST | 2026-12-28 | the ask: whole site, as a player, seven questions (broken, ugly, path, usability, intent drift, cult coherence, experience), records built for optimal implementation |
| [calibration.md](./calibration.md) §6, §10, §11 | 2026-11-27 → 2026-12-07 | outsider charter, agent rules, recurring deviations, finding format |
| [qa-pass.md](./qa-pass.md) §13, §16 | 2026-11-25 → 2026-12-27 | severity scale, the nine live checks |
| skill `scout-playtest-review` | 2026-10-28 → 2026-11-27 | first-use path, personas, Nielsen scorecard, game questions, evidence honesty, harness tricks |
| [cult-icon.md](./cult-icon.md), [module-form.md](./module-form.md) §12 | — | the cult and intent lenses |

## Changes
- 2026-12-28 · v1.1.0: lens 8 «Jobs bar» and calibration against a reference page (Sasha 09:24–09:26 MST), after the first run.
- 2026-12-28 · v1.0.0: created (Evolver), child of calibration; calibration §6 now points here for whole-site walks.

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| 2026-12-28 | [First walk](../02-strategy/player-walk/2026-12-28/README.md): 5 personas, 38 findings, 7 root causes | novelty: first whole-site walk; showed that 43/43 rows done ≠ a good game | Wizard: lens 8 and reference-page calibration (v1.1) |
