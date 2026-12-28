---
protocol: etalon/v1
id: calibration
button: "«Сверить с эталоном»"
version: 1.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Work that reaches players true to every etalon above it, and instruments we can trust"
calibration: "Each finding names the etalon line it breaks: canon (E1), spec or template (E2), tests (E3), outsider use (E4)"
attunement: "Fix at the level where the deviation lives"
input: "The thing to calibrate and its level (change, feature, release, practice): a PR, spec, URL or file"
output: "Ranked findings, each with its etalon line, and corrections made at the right level"
examples: []
feeds: [qa-pass, roasting, player-walk]
shift: "Craft (nearest 115)"
summary: "Calibration («Сверка с эталоном»): testing and QA as return to the etalon. Wizard W1–W7 (object → etalon chain → pre-mortem → machine measure → outsider measure → person measure → close and recalibrate); the chain E0 person · E1 canon · E2 spec · E3 tests · E4 live; finding format with an etalon line; correction at the right level; instrument check; intervals; agent rules; recurring deviations. Parent of qa-pass and roasting for QA. Replaces qa-testing v0"
status: "draft v1 (2026-11-27, first run: #562)"
when:
  - task: "Testing and QA of anything (a PR, a feature, a release, a template): check it against its etalon chain, measure with machines, outsiders and people, close every deviation into a correction"
    at: "(children: qa-pass, roasting)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Calibration: return every thing to its etalon («Сверка с эталоном»)

*Name confirmed by Sasha 2026-11-27 14:09 MST («да отлично»). Canonical template v1, 2026-11-27, Evolver (Hark). Replaces [qa-testing.md](./qa-testing.md) v0 (same day). Built by the [meta-template](./meta-template.md) §9 (Wizard + Template), roasted by [roasting.md](./roasting.md) v2 ([roast of v0](../02-strategy/research/qa/roast-of-qa-testing-v0.md)), found by [integral-synthesis.md](./integral-synthesis.md) across 42 exemplars in 7 clusters ([synthesis v1](../02-strategy/research/qa/synthesis.md)). The system's invariant (Sasha, 2026-11-27 13:18 MST): «возвращение к эталону самости чего бы то ни было». This template is that invariant applied to our own work: testing and QA.*

## Meta-description
- **Level / parent:** L2 · Craft · parent: [meta-template.md](./meta-template.md)
- **Children:** [qa-pass.md](./qa-pass.md) (E3 machine measure, one PR); [roasting.md](./roasting.md) (outsider measure, any artifact); [player-walk.md](./player-walk.md) (E4 over the whole site: walked station by station as a player, records built for implementation; 2026-12-28)
- **Lens(es):** Causal (comparison with a measure), Blueprint (the chain of etalons)
- **Shift carried:** Craft (nearest PST 115) · check: a fresh agent runs the Wizard on a feature and every finding names its etalon line
- **What emerges:** work that reaches players true to every etalon above it, and instruments we can trust
- **As a part of the whole:** the Etalon system's invariant turned on itself: before anything asks a person to return to their etalon, it has returned to its own
- **Version:** v1.2 · last changed 2026-12-28 (child player-walk; §6 points to it for whole-site walks) · v1.1 2026-12-07 (click-through instrument rules §10, two §11 lines) · change log: v1 = etalon chain, traceability, instrument check, Wizard; v0 (qa-testing) = 8 invariants, loop, formats
- **Status · applied in:** draft v1 · first run: issue #562 (roast fixes)

### Awakened holon: four fields (§6a)
- **Input:** The thing to calibrate and its level (a change, a feature, a release, a practice): a PR, spec, URL or file, plus the repo docs and approvals that hold its etalon lines (Wizard W1, W2).
- **Output:** Work that reaches players true to every etalon above it, and instruments we can trust: findings that each name their etalon line, and corrections made at the level where the deviation lives.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 · Craft, parent [meta-template.md](./meta-template.md); children [qa-pass.md](./qa-pass.md) (E3 machine measure, one PR) and [roasting.md](./roasting.md) (outsider measure); replaces [qa-testing.md](./qa-testing.md).

---

## 0. Wizard
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| **W1 Object** | What is calibrated, at which level: change (one PR) · feature (a spec) · release (what players see) · practice (a template, a process) | the thing (PR, spec, URL, file) | one line: object + level | the object is in front of you, not remembered |
| **W2 Etalon chain** | Name the etalon lines it must match, top down: E1 canon § (GoBY, core-flow rules), E2 spec DoD / template §, E3 the tests that encode them. Touches title, intro, reveal, themes or game entry? | repo docs, approvals | a short chain list; core-flow flag | every line found or marked «missing etalon»; core flow → Sasha's yes to the exact change is on record |
| **W3 Pre-mortem** | «A month later this failed. Why?» Run [roasting](./roasting.md) Crash-test: 12 failure modes, each with its stress signal | W1, W2 | 12 rows → the 3 worst become test cases | the 3 worst have a test case or a spec line |
| **W4 Machine measure (E3)** | Run [qa-pass](./qa-pass.md) on the preview: iPhone 15 390, iPad, 1440, reduced motion, en/es/ru, axe | the PR | QA table | green, no retry-to-green; paid calls blocked |
| **W5 Outsider measure (E4)** | Two sessions in parallel: guest at 390 (harness) + Evolver test account at desktop (§6), plus an adversary charter. Every finding in the §4 format | live or preview URL | ranked findings with etalon lines | no Blocker; every finding has its etalon line or is marked taste |
| **W6 Person measure (E0)** | Sasha's in-person round with 5 first-timers: the 3-second navigation test (GoBY §25.12: screen shown 3 s, hidden, three questions) + E0 felt layer; the lagging layer is read later from behaviour | Sasha's yes, 5 people | pass count + words | §25.12: a screen passes when 4 of 5 answer all three (confirmed by Sasha 2026-11-27) |
| **W7 Close and recalibrate** | Each deviation → a correction at its level (§5). Instrument check (§7). Debrief if it reached a player (§8). Adjust the interval (§9). Trace line | W3–W6 | tests, spec lines, canon questions, checklist lines | every action item has an owner and an artifact |

Branches: **change** = W1 → W2 → W4 → W7. **Feature** = W1–W5, W7. **Release touching a core flow** = all seven, nothing ships without Sasha's yes to that exact change. **Practice** (a template) = W1, W2, W3, W7.
Short form for a button: «сверить с эталоном» = W1 → W2 → W4 → W5 → W7.

## 1. Essence
**Every check compares a thing with its etalon. Every etalon is traceable to the one above it, up to the person's own. Every measuring instrument is itself checked. Every deviation becomes a permanent correction.**
A test is a comparison with an etalon; a bug is a deviation from one. «Find it cheap, find it once» (v0) is the how: measure as low and early as possible, by someone who did not build it, and never find the same deviation twice.

## 2. The etalon chain (our nested etalons)
| Level | Etalon | Who measures | Instrument |
|---|---|---|---|
| **E0** | the person's own etalon: did the player come closer to themselves? | first-timers, Sasha | two layers (Sasha 2026-11-27): **felt** = the subtle feeling at the moment of reading the phrase and the shadow, «very close to his essence», a before/after line (capture it, do not only rate it); **evolutionary, lagging** = movement on the uniqueness scale ([uniqueness holomap](../holomaps/uniqueness_holomap.md) 7 stages; /quiz Q2 categories), read from behaviour over weeks. One phrase = recognition, never progress. How to catch the felt layer: [felt recognition synthesis](../02-strategy/research/felt-recognition/synthesis.md) |
| **E1** | Sasha's transmission and the canon: GoBY (§14 principles, §25 navigation), core-flow rules, approvals | Sasha decides; Evolver checks against it | canon lines, the core-flow gate |
| **E2** | the spec and its DoD; templates (etalons of work) | Evolver | spec-handoff DoD, review of the diff |
| **E3** | working standards: Playwright specs, axe, overlap checks | CI | qa-pass |
| **E4** | the live build: what a person actually sees | outsiders | roast walk, adversary, bundle check |

Rules of the chain (metrology):
1. **Trust flows down, error accumulates.** A green test is only as true as its spec line; a spec only as true as the canon. Machines measure low; people measure high.
2. **Never calibrate an etalon against itself.** Our agents grading our agents share drift. The independent methods are a fresh agent that did not build it, the guest session, and at the top Sasha and the first-timers.
3. **Etalons change in versions, on evidence, damped.** E1 only through Sasha. E2 through the trace line and a version bump. A test changes only with the spec line it encodes.
4. **A failed etalon recalls what it passed.** A wrong spec line or test re-opens every merge it approved.

## 3. Severity = distance from the etalon × its level
Scale from [qa-pass.md](./qa-pass.md) §13 (one source): **Blocker** (first-use path cannot finish; a deviation from an E1 canon line on a core flow; a control covered) · **Major** · **Minor** · **Polish** (taste, no etalon line). A deviation from E1 outranks one from E3 of the same size. Ship rule: zero Blocker, zero Major on touched screens.

## 4. Finding format (every finding, every agent)
`[Severity] · etalon line (E-level + file §, or «missing etalon», or «taste») · screen URL · viewport · account (guest / Evolver / Sasha) · expected · saw (exact quoted text) · why it matters to a person · fix · evidence (screenshot, log, test) · observed@390 / @1440 / code`
No quoted text or evidence: thrown out. «Missing etalon» on something that matters: a question to Sasha (E1) or a new spec line (E2), not a silent fix.

## 5. Correction at the right level
| Deviation from | Correction |
|---|---|
| E4 vs E3 (the test missed it) | a new spec in `e2e/`, red before the fix, green after |
| E3 vs E2 (the test encodes the spec wrongly) | fix the test; recall what it passed |
| E2 vs E1 (the spec drifted from canon) | fix the spec line; re-check the builds on it |
| E1 missing or unclear | one question to Sasha with a recommendation; nothing ships on a guess in a core flow |
| E0 (works, true to canon, people still don't come closer) | the canon itself is the question: bring it to Sasha with the first-timers' words |

## 6. Outsider measure charter (copy into browser tasks)
*Whole-site walk (all stations, all personas, ranked backlog): run [player-walk.md](./player-walk.md) (v1, 2026-12-28, on Sasha's «THE WEBSITE IS A MESS NOW… сделай из него эталон который отсматривает весь сайт пошагово, тестируя его как ИГРОК»). The charter below stays the short form for one feature or release.*
- **Guest, phone 390** (harness page, presigned URL pasted whole, no params after the signature): title → start → intro (time it, find Skip) → first result → village → 2 places → instrument → back. Stop at the paste screen of the reveal unless Sasha said yes (a reveal is a paid AI call).
- **Evolver test account, desktop** (`alexanderkonst+evolver@gmail.com`; verify «Evolver AI» first; never Sasha's account unless he asks): every open place, one room each, back; Home, Quest Board, instrument faces, profile, es and ru on 2 screens; Nielsen's 10, 1–5.
- Both: top 10 ranked (blocks > friction > trust > polish), 3 worst screenshots, what works. No payments, messages, deletes, account creation. Read-only.
The two sessions find different deviations (2026-11-27: almost no overlap). Always both.

## 7. Instrument check (who checks the checkers)
| Instrument | Its etalon | Check | Fail signal |
|---|---|---|---|
| CI tests (E3) | the spec line they encode | zero flaky; each spec names its DoD line | a retry on main; a test with no DoD line |
| Browser agents | the screen itself | quoted text confirmed in code before filing; timing only from local Playwright | agent timing off by >2× (seen: 44 s intro reported as 16 s) |
| Roasts | each other | two independent sessions on a core screen agree on its Blockers | a Blocker one sees and the other misses: resolve, never dismiss (Hubble) |
| The first-timer test | Sasha's canon | same script, silent, the player's words kept verbatim | a helper explains the screen |
| This template | the Shift check | the next 3 features: every finding had an etalon line | findings without one |
When an alarm fires, suspect the instrument first, then the thing. A disagreeing check is resolved, never overruled.

## 8. Debrief (one page, after a deviation reached a player)
1. Timeline (times with zone). 2. Impact. 3. Which etalon was violated, and why each instrument in the chain did or did not catch it. 4. Contributing factors as a tree (never «human error» or «agent error»). 5. Near misses. 6. What worked. 7. Corrections (§5), each with owner, artifact, status. Blameless.

## 9. Intervals (how often each surface is re-measured)
- Core flows (title, intro, reveal, entry): every release, both sessions.
- A surface that had a Blocker: next 3 releases, then back to normal.
- Stable surfaces: E3 on every PR; outsider walk monthly.
- Practice: re-read old debriefs monthly; prune §11 lines whose test has stayed green for 3 months.

## 10. Agent rules
1. Look before judging; mark `[from code only]` otherwise.
2. The browser agent cannot resize: 390 = harness or local Playwright.
3. Guest and signed-in are different products: run both.
4. 30 s on any «Loading» before calling a hang; up to 5–7 min on the reveal, no reload; then a fresh sign-in before filing.
5. Check live = main from the bundle (`assets/index-*.js`, grep a string from the newest commit).
6. Block `**/functions/v1/generate-*` in tests; a real reveal needs Sasha's yes.
7. Never retry to green; quarantine with a cause.
8. Before filing: list open issues and PRs; one issue per surface group; core-flow issues marked «no merge without Sasha's yes».
9. Persist each slice to a file at once.
10. Proof hygiene: a button exists ≠ it works; a screenshot ≠ it reads well; green ≠ the new journey is covered; preview ≠ live; the agent's «done» ≠ the screen.

- Core-flow PR (2026-11-29, reveal case): label `core-flow`, automerge off; merge only with the founder's before/after yes linked in the PR, one yes per approved item id. Before merge, diff shipped behaviours against the approved list; anything extra is a new item.
- Core-flow e2e runs WebKit (iPhone) and Chromium, guest and signed-in, en + es + ru, plus one reload mid-flow; a mocked AI is fine for flow, never for timing claims. Every new player-facing line exists in en/es/ru before merge.
- Copy attributed to the founder or a session is verbatim with recording + timestamp; paraphrase is labelled and needs his yes. PR screenshots are taken after animations settle.
- No «done» to the founder before a live walk: the agent plays the flow on the live site under its own account, pastes its own answer in one action, and a calibration runs in parallel. Report only what was seen; mark the rest «not checked».
- A status driver must see what it drives (query branches by issue number across all pages) or report itself blind.

- Click-through instruments (2026-12-07, bioclock run): (a) tap a control at its visible hit area and assert `elementFromPoint` at the tap point IS that control; a button's box can be as big as the whole dial (crown 200×200) and its centre then hits a neighbour. (b) Every control: its hit area fully inside the viewport at 390 and 1280. (c) Set the language the way the app reads it (`localStorage app-language` or the `/ru` `/es` prefix) and confirm the header changed before judging strings. (d) Expected behaviour comes from the code and spec of the build under test (e.g. which place a component is mounted as), never from memory. (e) Keep a console-noise allowlist (third-party «Permissions policy violation: unload») so real errors stand out. (f) A failing check is first rerun with the instrument fixed: in this run 6 of 9 first failures were the script, 3 were the product.
- Machine click-through script for a component: [tools/clickthrough_qa.py](./tools/clickthrough_qa.py) (local Playwright, guest) (every page × 390 touch + 1280 mouse × reduced motion × en/es/ru; each control by pointer AND keyboard; state read from data-* attributes; persistence after reload; screenshots per state). Copy and adapt for any interactive surface.

## 11. Recurring deviations (append one line per closed debrief; prune per §9)
- [ ] Floating launcher (Chat) or instrument glyph covers a primary control at 390 / 768 / 1440
- [ ] Content slides under a fixed transparent header on scroll
- [ ] Primary CTA low contrast on dark art (PRESS START class)
- [ ] A warning and its gate disagree
- [ ] Wrong state painted before data loads
- [ ] A control with no accessible name or role
- [ ] Same-looking control, different behaviour on different screens
- [ ] A tour, modal or autoplay the player cannot close (E1: GoBY §25, the same gesture closes)
- [ ] Hardcoded English after a language switch; words run together across spans
- [ ] Unknown slugs fall into `/:username`
- [ ] Wait copy far from real time

- [ ] Promise in copy with no control behind it for one audience (guest vs signed-in) (2026-11-29)
- [ ] Mixed languages on one screen after fallback to en (2026-11-29)
- [ ] Reload mid-ritual drops the player into a legacy screen (2026-11-29)
- [ ] Primary button dead or misrouted while the entry animation runs (2026-11-29)
- [ ] After-screen state contradicts the rite just completed (2026-11-29)
- [ ] A control cut by the screen edge (crown of a dial placed in a corner): visible but untappable (2026-12-07)
- [ ] A new aria-label or button text added only in en; es/ru fall back to English (2026-12-07)
- (2026-12-07, clock) **Same thing on two pages → diff the DOM, not screenshots.** Freeze time (`page.clock.set_fixed_time`), serialise the component's SVG in its own units, normalise generated ids, diff page A vs page B; every remaining line is either an allowed difference written in the etalon or a bug. Also: tap the part of a control that is on screen (a hit rect can extend past the viewport), and check every bitmap's `naturalWidth` against its drawn width × device pixel ratio.

## 12. Anti-patterns
A check with no etalon. Calibrating the agent with the agent. Dismissing a disagreeing check. One layer. The builder measures only their own work. A date beats the evidence. A finding with no owner. Retrying to green. Trusting «done». A limit written as an instruction. Statistics from 5 people. A single root cause. «Etalon» as decoration without a line it points to.

## 13. Worked example: 2026-11-27
Roast of the live game, two sessions ([roast-2026-11-27.md](../02-strategy/research/qa/roast-2026-11-27.md)). With etalon lines the four Blockers read as one deviation: the instrument acting without the player (E1/E2: GoBY §25 «the same gesture closes it and the player is exactly where they were»; instrument architecture «Same gesture closes; Esc closes; focus returns»). Corrections: issue #562 (four core-flow items on Sasha's yes, 2026-11-27 12:55 MST). Instrument lessons: a guest run spent one paid reveal call → rule 6; browser-agent timing unreliable → §7.

## Genealogy
| Source | Date | Contributed |
|---|---|---|
| [qa-testing.md](./qa-testing.md) v0 | 2026-11-27 | 8 invariants, loop, finding and debrief formats, agent rules, checklist |
| [roast of v0](../02-strategy/research/qa/roast-of-qa-testing-v0.md) | 2026-11-27 | the changed question; «true but wrong»; the 27th: name the etalon line |
| [synthesis v1](../02-strategy/research/qa/synthesis.md), 7 clusters / 42 exemplars | 2026-11-27 | etalon chain, traceability, instrument check, damped etalon change, recall, adaptive intervals (metrology); layers, adversary, close the loop (6 other clusters) |
| Sasha, «инвариант всей системы» | 2026-11-27 13:18 MST | the frame: return to the etalon of selfhood of anything |
| skill `scout-playtest-review` patterns log | 2026-10-28 → 2026-11-27 | agent rules, recurring deviations |

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
