---
protocol: etalon/v1
id: quality-bar
button: "«Прошло планку или нет»"
version: 0.3.1
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: calibration
etalon: "Every screen, page, card, flow and the whole site is judged by one short bar that together means «Jobs would ship it, it is iconic, it feels sacred without religion, anyone can use it, nobody gets lost, and nothing can be removed»"
calibration: "Pass = the four gates (F1 Focus, F2 Simplicity, F3 Usability, F11 Navigation) at 5, every check at 5, every judged filter at 4 or 5; every score rests on a quoted observation; two scorers agree within 1 point"
attunement: "Holy, simple, unmistakable"
input: "One object (a card, a screen, a flow, the whole site), its kind, and the anchor sheet (later: the reference page)"
output: "A scorecard: each filter scored with one quoted observation and the one thing to cut or change, a pass / not-yet verdict, severities in calibration terms"
examples: []
feeds: [player-walk, interface-etalon, design-process, iconography, infographic, cult-icon, roasting, honest-judge]
shift: "Craft (nearest 115)"
summary: "Quality bar («Прошло планку или нет»): eleven filters, Sasha's six (Jobs/focus, maximal simplicity, usability, iconic wholeness, sacred without religion, navigation without loss) and five Evolver filters he accepted 2026-12-28 10:55 CST (truth, craft, aliveness, recognition, one language). Four gates, three hard checks, judged filters with 1/3/5 anchors from the first player walk; one defect, one filter; how to score a card, a screen, a flow and the whole site; a 60-second glance before the full card. Used as lens 8 of player-walk, by interface-etalon §3b, by iconography for cards, and as the gate of the reference page."
status: "v0.3 (2026-12-28, Evolver): list accepted by Sasha 10:55 CST; tests, anchors and gate logic are Evolver's draft after a roast; adopted when the agreement test passes (§8)"
when:
  - task: "Judge whether a card, screen, flow or the whole site is good enough to ship or to become a reference"
    at: "every player walk station, design step 4 (polish and approval), every Book card before the Book, before any announcement"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
changes: "0.3.1 (2026-12-28 11:30 CST): §7 decided by Sasha 11:26 («Сначала я задаю планку, потом ты учишься имитировать.»): he sets the QB-F5 bar, Evolver learns to imitate; QB-F6 and QB-F10 hard · 0.3.0 (2026-12-28 11:15 CST): second pass after a roast (Sasha 10:55: «Сделай прожарку результата, а потом еще один проход»): counts and gates made consistent (four gates incl. F11; F6–F10 accepted, tags removed); IDs prefixed QB-; checks vs judged filters, 4 defined, severities mapped to calibration; one defect, one filter with an owner line per filter; sharper observable tests (blur, cover, strike, crop, tree, grayscale); F5 made a kitsch check plus judged presence with anchors; 1/3/5 anchors from the 2026-12-28 walk; scoring per kind (card via iconography, screen, flow, whole site); 60-second glance first; walk evidence moved into anchors; agreement test as adoption gate · 0.2.0 (10:50): F11 Navigation gate · 0.1.0 (10:45): born"
---
# Quality bar: pass or not yet («Прошло планку или нет»)

*Born 2026-12-28 on Sasha's words. 09:24 CST: «Что я точно знаю это то что я хочу продукт который бы одобрил бы Стив Джобс. Пока что он бы разругался.» 10:38: «Но фильтр джобса не единственный. Еще цельная культовость ("iconic" grade). Еще ощущение священности без религиозности и даже "spirituality" в ее мейнстрим понимании. Что еще включим? Юзабилити точно! Максимальную простоту. Обе эти вещи наверное у Стива. Сделаем список и вообще эталон по этому пожалуйста.» «У нас мощнейший концепт, но реализация пока сильно не дотягивает.» 10:47: «Навигация - важнейшая часть культовости!!!!!! Навигация должна быть супер понятной всегда! Потерянности быть не должно.» 10:55, on the five added filters: «Да. Сделай прожарку результата, а потом еще один проход, это важная задача.» Evolver draft; evidence: [player walk 2026-12-28](../02-strategy/player-walk/2026-12-28/README.md).*

## Meta-description
- **Level / parent:** L2 · Craft · parent: [calibration.md](./calibration.md): this is the E1 canon of «good» that calibration measures against. A finding names its line as `quality-bar QB-F4 (E1)`.
- **Used by:** [player-walk.md](./player-walk.md) lens 8, [interface-etalon.md](./interface-etalon.md) §3b (the Jobs filter is QB-F1 here), [iconography.md](./iconography.md) (cards), [design-process.md](./design-process.md) step 4, [infographic.md](./infographic.md), [cult-icon.md](./cult-icon.md), [roasting.md](./roasting.md).
- **IDs:** QB-F1…F11 here; iconography primitives are IC-P1…P11; interface principles are IE-P1…P11. Always write the prefix.
- **Words:** naming follows the [glossary](../canon/glossary.md): village → spaces → quests and work tools; shops opened by some spaces.

## 1. The rules of scoring
1. **One defect, one filter.** Score a defect only under the filter that owns it (§2, column «Owns»); other filters do not deduct for it.
2. **Two kinds of filter.** *Checks* are pass/fail: pass = 5, any miss = 1, and the miss is the finding. *Judged* filters use the anchors: 5 = matches the 5 anchor; 4 = a 5 with one polish-level defect named; 3 = matches the 3 anchor; 2 = between 1 and 3; 1 = matches the 1 anchor.
3. **Pass** = gates (QB-F1, F2, F3, F11) at 5, every check at 5, every judged filter at 4 or 5. Any lower score names the one thing to cut or change; cuts first.
4. **No observation, no score.** Every score quotes what was seen (text, count, screen).
5. **N/A** only where §4 allows it for that kind of object.
6. **Severity** (calibration §3): a gate below 5 on a core flow = Blocker; a gate below 5 elsewhere, or any check at 1 = Major; a judged 3 = Minor; a judged 4 = Polish.

## 2. The eleven filters
Anchors are first readings from the 2026-12-28 walk, one rater; they become a screenshot sheet in §8.

| ID | Filter | Kind | Owns | Pass test (observable) | Anchors 1 / 3 / 5 |
|---|---|---|---|---|---|
| QB-F1 | Jobs would ship it (focus) · **gate** | judged | what exists on the surface: inventory and audience | List every element. Each is live for this person now: no locked, empty, «coming soon» or «example» item, no second audience (investor, developer, sales). Strike test: removing any element loses something you can name. Stage question, asked last: is there one moment here worth showing? | 1 title menu with ABOUT and CODE · 3 one empty or locked item shown with its «why» line · 5 the quest board («This moon's call») |
| QB-F2 | Maximal simplicity · **gate** | judged | the effort to do the one thing: read, wait, ask, go elsewhere | Blur test: one thing stands out and it is the primary action. Cover test: with all but the headline and the button hidden, nothing more must be read to act. A stranger names the purpose and the move in 3 s. | 1 reveal paste screen (14,000-character prompt) · 3 two equal buttons («Two courses, one path. Start with either.») · 5 waterfall lock («Find your Uniqueness first» plus the way) |
| QB-F3 | Usability · **gate** | check | measurable access and response | Contrast WCAG 2.2 AA (4.5:1 text); targets ≥44 px; primary action within 3 Tab stops with visible focus; focus trapped in overlays; first content under 1 s or a skeleton; zero dead controls; at 390 px the primary action sits in thumb reach; works at 390 and 1440. | pass / fail |
| QB-F11 | Navigation without loss · **gate** | check + judged | where I am, names on the tree, the five ways, back, Esc and reload | *Check:* the shell (rail, title, back) names this place by the glossary tree; back goes up one level; Esc closes an overlay and never leaves the space; reload keeps the place; no dead end; all five ways present: tap around, one suggested next quest, the menu, the six faces panel, a visible way to the village map (its form is open in the roadmap). *Judged (tree test):* a stranger shown one screen says village → space → quest or work tool, and gets to the village map in one tap. | 1 Equilibrium «Back to village» lands on the title · 3 correct, but a stranger hesitates · 5 the 404 («This page is not in the village») and its way home |
| QB-F6 | Truth | check | every claim about content, people, state and numbers | Every claim, count, presence («Others are here»), level and promise has a control or a fact behind it on click; nothing contradicts another screen. | pass / fail |
| QB-F10 | One language | check | every word | 0 strings outside the reader's language (EN, RU, ES), 0 internal terms, spec numbers or prompts, 0 broken sentences; every name as in the glossary ([linguistic-etalon.md](./linguistic-etalon.md)). | pass / fail |
| QB-F4 | Iconic wholeness | judged | sameness across places, plus one symbol | Crop test: a 20% crop shown among crops of 3 other products is picked as ours by 2 of 3 strangers *(threshold to calibrate)*. Same shell, art hand, type, palette and names as the village map. At least one element distinctive enough to be a symbol. | 1 sign-in, Forum, shop (another hand) · 3 our palette, generic layout · 5 village map art with the moon dial |
| QB-F5 | Sacred without religion | check + judged | presence and ritual | *Check:* 0 stoplist words («energy», «vibration», «spiritual journey», «unlock your potential», «manifest»), 0 borrowed symbols (chakra, om, lotus, cross, galaxy, nebula), 0 price, timer or badge inside a ritual space. *Judged:* a threshold (a distinct moment of entering); held emptiness (≥40% of the first view empty, *threshold to calibrate*); one act the person does with attention (naming, opening, keeping); still set apart in grayscale with every glow removed. | 1 the $222 card inside the Live Room · 3 calm and clean, no threshold or ritual (quiet software) · 5 the waterfall chest; the moon clock |
| QB-F7 | Craft where nobody looks | judged | finish inside the object, worst state included | Empty, error, loading and locked states are each written and drawn; labels legible on the art; no ghost layers; a screenshot of the worst state would still score 4 on QB-F4. | 1 a raw error or a blank wait · 3 main state finished, empty state generic · 5 the 404 |
| QB-F8 | Aliveness | judged | the consequence of an action, and what changed since the last visit | After the first press something in the world changes that the person can see and name; an after-screen says what they got and where it lives (IE-P7); on return, home shows what is new. A one-visit scorer marks the return part «needs a returning account». | 1 «My AI» opens nothing · 3 a short notice only · 5 Journey «WHAT HAPPENED» |
| QB-F9 | Recognition | judged, returning account | it is about me | A returning player meets their own name, talent and personal next step, in their own words, on the first screen; never a first-run menu. | 1 the intro again for a returning player · 3 name only · 5 own words and own next quest (no live anchor yet) |

## 3. Wizard
- **W0 Glance (60 s).** Blur test, cover test, tree test. Any fail = not yet: write the cut and stop, unless a full scorecard is asked.
- **W1 Checks** (fast, binary): QB-F3, F6, F10, the check halves of F5 and F11.
- **W2 Gates:** QB-F1, F2, F11 judged half.
- **W3 Judged:** QB-F4, F5, F7, F8, F9.
- **W4 Verdict:** pass or not yet; the shortest list of cuts and changes, cuts first; severities by §1.6.
- **W5 Reference line:** once the reference page exists, «vs reference: what differs». Log the run in the Library.

## 4. How to score each kind
- **Card** (Book card, cult icon): QB-F2 = IC-P1 one sign plus the 5-second wordless test; QB-F4 = the Language primitives IC-P2, P4, P9, P10; QB-F5 = the Presence primitives IC-P5, P6, P7 plus IC-P8, P11; QB-F3 = contrast and legibility at 64 px; QB-F11 = IC-P10, its place in the canon; QB-F8, F9 N/A. Full scoring by [iconography.md](./iconography.md) (out of 22); the infographic delta there is a proposal until Sasha's yes.
- **Screen:** all eleven.
- **Flow:** score each screen; the flow's gate score is its lowest step; plus three flow tests: end to end with no dead end (QB-F11); back, reload and Esc at every step (QB-F11); an after-screen that names what you got (QB-F8).
- **Whole site:** QB-F1 = the inventory of places: no locked or empty space shown without its «why» line (IE-P5); QB-F4 = after 3 minutes a stranger sketches the village map with at least 3 recognisable spaces; QB-F11 = all five ways checked from every space's entry screen; QB-F10 = string coverage in EN, RU, ES; the site passes only if every space's entry screen passes.
- **Who can score what:** an agent alone can run every check plus QB-F1, F2, F7, F11 check half. QB-F4 crop test, the QB-F2 and F11 stranger tests, QB-F9 and the QB-F5 arbiter step need a human. Agents never sign each other off (interface-etalon §7).

## 5. Scorecard (copy)
| Filter | Kind | Score | Observation (quote) | Cut or change |
|---|---|---|---|---|
| QB-F1 Jobs (gate) | judged | | | |
| QB-F2 Simplicity (gate) | judged | | | |
| QB-F3 Usability (gate) | check | | | |
| QB-F11 Navigation (gate) | check + judged | | | |
| QB-F6 Truth | check | | | |
| QB-F10 One language | check | | | |
| QB-F4 Iconic | judged | | | |
| QB-F5 Sacred | check + judged | | | |
| QB-F7 Craft | judged | | | |
| QB-F8 Aliveness | judged | | | |
| QB-F9 Recognition | judged | | | |
| **Verdict** | | pass / not yet | | |

## 6. Anti-patterns
- Raising a score because the concept is strong. The bar judges what a person meets, not what we mean.
- Fixing QB-F1 by adding explanations. Focus is solved by removing.
- Reading «sacred» as decoration (gold, glow, symbols). It comes from threshold, emptiness, attention and truth.
- Scoring one defect three times; scoring without a quote; inventing a stricter metric than the bar.

## 7. Decided by Sasha
Sasha, 2026-12-28 11:26 CST, verbatim, answering «who decides on sacred, and does one false claim or one untranslated string mean not yet?»: «И то и другое. Сначала я задаю планку, потом ты учишься имитировать.» Status: decided (his).
1. **QB-F5 arbiter:** Sasha sets the bar first. His scores on QB-F5 (and his word on any reference page) become the anchors; Evolver learns to score like him from those anchors and scores alone only once the agreement test (§8) shows it matches him. Until then, a disputed QB-F5 goes to Sasha.
2. **Truth and one language are hard:** one false claim (QB-F6) or one string outside the reader's language or the canon (QB-F10) = not yet. Sasha, 11:30 CST, verbatim: «Да, прошло это когда прошло».
3. Open: which page becomes the reference, once his menu, hero's path and map of spaces are written.

## 8. Adoption test (agreement)
Build the anchor sheet: screenshots from the 2026-12-28 walk for levels 1, 3 and 5 of each judged filter. A cold agent and one human score the same 3 screens independently on this bar. v0.3 is adopted when they agree within 1 point on every filter *(the 1-point limit is a guess to calibrate)*. If they differ by 2 or more, re-score against the sheet; remaining disagreement goes to Sasha (§7.1); his score becomes an anchor.

## Library of results
| Date | Run | Shift check | Template change |
|---|---|---|---|
| 2026-12-28 | First player walk, retro-scored by root cause ([walk](../02-strategy/player-walk/2026-12-28/README.md)) | unknown | born (v0.1) |
| 2026-12-28 | Roast round 1–2, meta-roast, 27th: 10 findings (counts and gates inconsistent, vague tests, overlaps, F5 not operational, no kinds, the bar failed its own F1/F2) | unknown | v0.3: all ten closed |

Template: calibration v1 + interface-etalon §3a + roasting v2 · Version: v0.3 · Shift check: unknown
Template change: quality-bar v0.3; interface-etalon §3b now one pointer line; player-walk lens 8 scores the eleven filters.
