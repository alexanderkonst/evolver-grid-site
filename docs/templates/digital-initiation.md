# Initiation Design Wizard for digital products

*Name: Sasha 2026-11-28 11:25 CST («Визард дизайна Инициации для цифровых продуктов»). Was «Digital initiation». File name kept.*

`Version: v0 · last changed: 2026-11-28 · change log: v0.1 2026-11-28 11:30 renamed «Initiation Design Wizard», §7 wizard ↔ interface; v0 2026-11-28 (Sasha 10:55 CST: «Примитив должен остаться, только мы его затачиваем на язык иконографики, юзабилити, ux ui, экранов, кнопок, пользовательского пути… визард для цифрового продукта (в нашей парадигме холонического апстора)»). Draft, not yet roasted.`
Template: meta-template v3.1 · Parent: [initiation.md](./initiation.md) (the primitive stays as is). Siblings it hands to: [module-form.md](./module-form.md) (one screen), [subtraction-loop.md](./subtraction-loop.md) (cut until it gets out of the way), [spec-handoff.md](./spec-handoff.md) (build), [calibration.md](./calibration.md) (check), [course-as-app.md](./course-as-app.md) (the Holonic App Store). Evidence: [exemplars/digital.md](../02-strategy/research/initiation/exemplars/digital.md).

**Shift carried:** using the product changes who the user is, and the product shows it. **Check:** the user can say what they became, the product shows that new status, and they come back to it without being pushed.

**Scope.** Any holon of the Holonic App Store (PST 188: a Power sits inside a training, a training inside an app, an app inside the game). The seven components are the same at every level; only the size of each changes (§3).

## 0. Wizard
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | Name the holon and its level (Power, training, app, game) and the transition in one line «from … to …», as the store tile would show it (icon before → after, one name, one tagline) | the product, its data file or spec, its live URL | the transition line + level | the line names a new status of the user, not a feature or a content |
| W2 | Map the seven components onto the existing flow: for each, which screen, state, button, icon or message carries it now (from code, spec or the live page) | W1, the repo / page | the map table (§2 columns «Now») | every row has a screen reference or «missing» |
| W3 | Choose the dose: full rite (all seven, visible) or mini-arc (threshold → act → one question → mark); full rites only at real transitions | W1, §3 | the dose per holon | at most one full rite per holon; the parent holon has fewer full rites than it has children |
| W4 | Design each missing or weak row from the pattern library (§2): screen, icon, button, copy, state; each with a secular surface word and its depth | W2, W3 | the filled rows | each row passes its own «without it…» test in §2 |
| W5 | Ethics and dark-pattern check (§4) | W4 | seven yes/no | seven «yes» |
| W6 | Approval: anything touching the reveal, title or intro, themes, or game entry needs Sasha's yes to that exact change; then hand off by spec-handoff | W4 | approved list + issue | yes recorded per core-flow change |
| W7 | Shift check plan (§5 signals) + trace line + «Template change: …» | all | the plan and the line | each of the seven has one observable signal |

Short form: `A product that changes who you are, and shows it = W1 → W7`.

## 1. Essence
**A digital initiation is the primitive carried by screens: one deliberate entry, a focused gap, the user's own offering, a shown truth, a mark they shape, and a changed home they keep coming back to.**

The primitive is not changed. Only its carriers are: words → copy; places → screens; acts → buttons and inputs; marks → icons, artifacts, names; witnesses → people, the curator, the AI; rhythm → returns and notifications.

## 2. The seven components on screens (pattern library)
| # | Component | Carrier on screen (secular surface) | Patterns that work | Anti-patterns | Signal |
|---|---|---|---|---|---|
| 1 | **Transition** | the promise: store tile (icon before → after), product name, tagline, the result line on the final screen | name the new status, not the feature («Founder with an offer», not «Offer builder»); the final screen says who you are now | feature lists; «unlock 12 tools» | user can say what they became |
| 2 | **Threshold** | one entry screen, one primary button | one deliberate gesture (PRESS START, hold to enter); the world changes on crossing (palette, sound, motion, respecting reduced motion); the consent line and exit are visible here | entering by accident (auto-start, a modal you dismiss into); several equal buttons; a tour before the threshold | crossed / shown |
| 3 | **Gap** | focus mode | chrome, menus and notifications drop away (Journey takes away names, power and chat); one thing per screen; progress as a path, not a percentage; time feels set apart | upsells, badges, social counts, the main nav still shouting | completion of the gap without leaving |
| 4 | **Cost** | the user's own input | their truth in their words (a text field with a question, not a form); effort they choose; something real at higher levels (a message sent, an offer published); done by them, not watched (Vohs 2013) | paying to be seen; fake friction; a cost that humiliates; prefilled answers | offering completed (not skipped) |
| 5 | **Revelation** | the reveal screen | darkness then light: an honest wait, then one primary truth; shown, not explained (image, one sentence, the gift with its shadow); a pause with no call to action; catch: where in the body (tap), then their own word (field, never suggested) | a report; a dashboard; a share button before the pause; flattery (Barnum) | caught word saved; «sounds like me» 1–10 |
| 6 | **Recognition** | the mark | an artifact or name the user shapes, placed in Your House and visible in the village; earned, never bought (§23.2); a witness acknowledges: a person, the curator, or My AI asking, never supplying; a token that is a real capability (BotW's paraglider; My AI itself) | a badge for showing up; purchasable marks; a mark only the user can see | mark claimed; mark seen by others |
| 7 | **Return** | home after the rite, and the rhythm after | home shows the new status (changed world, not a toast); one button: the first act with the gift; the dip named in advance; a re-meeting on rhythm (next day «is it here?», a lunar phase, a moon); the next degree opens; the closing question «how has this structured me?» | ending on «Congratulations!» and the old home; engagement nags; streak guilt; selling in the afterglow | D1 / phase / moon return; one act made from it |

**Roles on screen.** Initiand = the user. Initiator = the voice of one who has crossed (the curator, Sasha in v0, later signed curators; the course author). Witnesses = the village, the Founders Collective, peers; My AI as a witness who asks. A product with no witness at all keeps at least an inner witness: the user's own earlier word shown back to them.

**Two layers, one symbol.** Every carrier has a plain surface everyone reads (a button, an icon, a name) and a depth the ready person meets. Never require the depth to use the surface; never pretend everyone met the depth.

## 3. Holonic sizes (same seven, different size)
| Level | Threshold | Gap | Cost | Revelation | Mark | Return |
|---|---|---|---|---|---|---|
| **Power** (one Console button) | the press | the seconds it works | the question or input | the result | the result saved under your name | applied once; the button stays |
| **Training** (minutes to days) | the start screen | the lessons | exercises in your words | the key insight / the formulation | a card or artifact | next-day check, then into life |
| **App** (weeks) | onboarding gesture | the core loop | your real material | the result that names you | profile and artifact | rhythm (lunar phase, moon) |
| **Game** (the path) | entering the world | a chapter | a quest done in real life | a degree | Your House, the village sees | the next degree, the ladder |

Dose rule (W3): rare intense rites bind, frequent ones become routine (Whitehouse). Full rites at real transitions only; everywhere else a mini-arc.

## 4. Ethics and dark patterns (W5)
1. Consent line and a visible exit at the threshold.
2. «No» and «leave» are one tap at every step; leaving loses nothing already earned.
3. The cost is the user's truth or effort, never humiliation, never money as the price of being seen.
4. Recognition never depends on paying or recruiting (FTC on MLM; love bombing; «you are uniquely chosen»).
5. No selling on the reveal screen or in the afterglow.
6. No dark patterns (hidden costs, confirmshaming, forced continuity, fake scarcity; ~11% of 11k sites use them).
7. Any «chosen» language passes the test: full disclosure in advance, free exit, recognition independent of payment.

## 5. Shift check signals (W7)
One observable signal per component, logged by the product where it can (event names in the spec): `threshold_crossed`, `gap_completed`, `offering_submitted`, `revelation_caught` (word + 1–10), `mark_claimed` / `mark_seen`, `return_d1` / `return_phase` / `return_moon`, `first_act`. Self-report is inflated by expectation, so at least one signal is an act the user makes in the world.

## 6. Worked example (sketch, from the dossier)
Breath of the Wild: threshold = waking in the Shrine of Resurrection; gap = the Great Plateau, a miniature of the whole game; cost = the four shrines; revelation = the King's story and the scale of the world; mark = the paraglider, a real capability; return = jumping off the plateau into the open world; ladder = the Master Sword, which needs 13 permanent hearts (temporary ones don't count).

## 7. The wizard and the interface: one line seen from two sides (Sasha's question 2026-11-28 11:25 CST; answer: Evolver, draft)
- **Same line, two sides.** The user journey (every touch from the first sight of the tile to the last return) is the initiation seen from the product. The initiation is the journey seen from the person: what changes in who they are. The wizard designs the second; the interface carries it.
- **Score and performance.** The wizard writes the score: which of the seven components happens where, at what dose. The interface performs it with screens, buttons, icons, copy, motion and timing. A good score badly performed fails; a beautiful interface with no score is decoration.
- **Every touch carries a component, or it is noise.** Label each touchpoint of the journey map with the component it carries. A touch that carries none is a candidate for subtraction ([subtraction-loop.md](./subtraction-loop.md)); a component no touch carries is the gap to design.
- **The interface ends at the return, not at the last screen.** Notifications, the changed home, the next-day re-meeting and the next degree are part of the interface. Most products stop at the reveal; that is where initiations break.
- **The interface is the secular surface; the initiation is the depth.** The user needs to see no ritual. A clear button is a threshold; a focused screen is the gap; a field for their own words is the offering. Usability and initiation are not in tension: each usability law serves one component (one primary action = threshold; reduce load = gap; clear feedback = recognition).
- **Output of the wizard = the annotated journey map:** each touchpoint × the component it carries × its signal. That map is what spec-handoff builds and calibration checks.

## Genealogy
Parent: initiation.md v1. Digital dossier: Malory (sword drawn five times before witnesses), Journey (Chen), Breath of the Wild, Vohs et al. 2013, the five-week iPhone study (pleasure early, meaning and daily ritual for lasting use), online rituals that keep their form, dark-pattern studies. Our corpus: Holonic App Store (PST 188), course-as-app (icon before → after), GoBY §23.2 artifacts, §25 navigation, Apple Seed v2 (the felt etalon).
