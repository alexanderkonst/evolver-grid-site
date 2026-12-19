---
protocol: etalon/v1
id: transformation-results
button: "Your change, measured in your own words"
version: 1.3.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "One page per client with goals in their words, 0 to 10 scores at start, mid and end, growth per goal, and the client's own verdict against what they expected"
calibration: "The client says in their own words whether it came true: less, as or more than expected"
attunement: "Score each goal in the client's own statement at start, mid and end, and ask for their verdict"
input: "The client's goals in their own words, their explanation of each, the 0 to 10 baseline, the desired change and the mid and end re-measures"
output: "One page per client in the private ledger: goals, scores then, mid and now, growth per goal and on average, a one-sentence result and the client's verdict"
examples: []
feeds: []
shift: "185 The Visible Shift"
summary: "One page per client: their goals in their words, 0–10 at start / mid / end, growth, one-phrase result, and their verdict against what they expected (Goal Attainment Scaling, −2…+2)"
status: "v1 (2026-11-17; The Crossing, The Vector, BUILD)"
when:
  - task: "Measuring a client's transformation"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Transformation results (measure a shift in the client's own words)

*v1.3, 2026-11-18 (statements come from the client's own explanation in session 1, baseline in session 2: Sasha). v1.2 same day (score statements, not topics; retrospective «then»; promise the measurement, not a number: Sasha). v1.1, 2026-11-17 (expected level in words, not a number: Sasha). v1 same day. Sasha: «это я буду дальше всем клиентам давать». First applied: The Crossing, client 1 (+113%). Used in: The Crossing, The Vector, BUILD (guarantee). Product map: [product_brief §0](../04-products/product_brief.md).*

## Meta-description
- Produces: one page per client: goals in their words, 0–10 scores at start / mid / end, growth per goal and on average, one-sentence result, and the client's own verdict against what they expected (Goal Attainment Scaling).
- Lens: **Causal** (named goals → baseline → desired change in their words → re-measure → verdict → fair exchange).
- Shift carried: PST 185 The Visible Shift: Measure in Their Words · before: the client's change is felt but unnamed, so it can't be shown or fairly paid · after: the change is named in their words, scored 0–10 at start/mid/end and judged against their own expectation · check: the client says in their words whether it came true, less / as / more than expected.
- Why: transformation can only be judged by the person who lives it. A simple scale lets them see what they received, and a person who sees the value they got calibrates the exchange by themselves (money, a gift, a referral, gratitude). Unseen value distorts the exchange.

### Awakened holon: four fields (§6a)
- **Input:** The client's goals in their own words, their explanation of each (session 1), the 0 to 10 baseline (session 2), the desired change in their words, and the mid and end re-measures (Steps 1 to 4).
- **Output:** One page per client in the private ledger: goals, desired change, then, mid and now scores, growth per goal and on average, the one-sentence result, and the client's own verdict against what they expected (Output form).
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default). Client pages live in the private ledger and are not linked here.
- **Place:** Level and parent in the template tree: open (the meta-description names none). Used in The Crossing, The Vector and BUILD (guarantee); product map in [product_brief §0](../04-products/product_brief.md).

## Never
- Never ask the client to price the shift in money. It is awkward, anchors the price and makes the client a judge. Value shows in the verdict and in whether they continue.
- Never rewrite their goal into our words. Their wording is the measure.

## Steps

**1. Goals (session 1).** Ask what they want to get, and write each goal in their exact words. 3–7 goals. Ask AI to synthesize them into one sentence: the desired result.

**2. Statements (session 1).** A goal is often a topic or a process («от концептов к приземлению»), which can't be scored. In session 1 ask for each goal: «Поясни, что это для тебя значит и чего бы тебе хотелось?» From their explanation, write one statement in the first person in their words, describing the lived result. Read it back and let them adjust it until it's theirs. Prepared statements are only a fallback draft, never the measure. Scale: 0 = совсем не про меня, 10 = полностью про меня. A goal about seeing more (gaps, blind spots) is scored as clarity plus action («я ясно вижу… и знаю, что с этим делаю»), never as «how many gaps I have», which rises as they grow.

**2b. Baseline (session 2).** Open session 2 with the statements from session 1: «Насколько это про тебя сейчас, от 0 до 10?» Short programs with no session 2 soon after: end of session 1. Write the number and any words around it («ну, на троечку»).

**3. Desired change, in their words (session 1).** For each goal: «Какой результат ты хочешь получить? Опиши словами, как это будет выглядеть и ощущаться.» Write it verbatim («чтобы абстрактное я регулярно приземлял, и оно становилось частью жизни, а не висело в воздухе»). Do not ask for a target number: nobody can know in advance what growth from 1 will feel normal. The description is the GAS zero, written now so mid and end compare with a record, not with memory.

**4. Re-measure (mid and end).** Two separate questions per goal:
- Growth: «Было 3. Сейчас на сколько из 10?»
- Retrospective «then» (end only): «Если смотреть отсюда, где ты был в начале?» Growing awareness often lowers scores mid-program (response shift): people see more and rate themselves lower. Report both the recorded start and the retrospective start; growth is counted from the retrospective one when it differs, and the page says so.
- Verdict: read back their description from step 3, then «Ты хотел, чтобы это выглядело вот так. Насколько это сбылось?» (scale in step 6).
Midpoint for long programs (e.g. session 7–8 of 15); short programs: end only. The pair gives both the measured growth and their conscious sense of the value received.

**5. Show the numbers.** Growth per goal = (now − then) / then. Average = growth of the average score (mean now / mean then − 1), not the mean of per-goal percentages, which one goal from a low base inflates. Mark skipped goals as skipped.

**6. Verdict (GAS, per goal and overall).** Against the step 3 description. Show the scale and ask: «По сравнению с тем, что ты хотел, ты получил…»
| Score | Meaning |
|---|---|
| +2 | сильно больше, чем ожидал |
| +1 | больше, чем ожидал |
| 0 | то, что ожидал |
| −1 | меньше, чем ожидал |
| −2 | сильно меньше, чем ожидал |

**7. Carry forward.** For each goal: «Растим дальше, держим или отпускаем?» The goals they keep, with a new desired change in their words, are point A of the next container.

**8. Close.** One phrase result («энергия и ясность выросли больше чем вдвое»), satisfaction 0–10, what would make it 9–10 (their words). Closing question: «Что двигаем дальше?»

## Output form (copy per client, keep in the private ledger)

| # | Goal (their words) | Desired change (their words) | Then | Mid | Now | Growth | GAS |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| | **Average** | | | | | | |

- Desired result (one sentence):
- Result now (one phrase):
- Overall GAS: · Satisfaction: /10 · For 9–10:
- Carry forward:

## Rules of thumb
- Public pages promise the measurement (start, mid, end, in the client's words), never a number or a percentage.
- Client data stays in the private ledger; public pages show it only anonymized or with their yes.
- For guaranteed containers, the verdict sits beside the hard result (BUILD: a purchase in any currency, product_brief §0.4).

## Technology
Phase Shift Technology Library, Technology 185: The Visible Shift.

## Sources
Goal Attainment Scaling (Kiresuk & Sherman, 1968); routine outcome monitoring (ORS/SRS, Miller & Duncan); pain NRS 0–10, ~2 points or ~30% is meaningful (Farrar et al., 2001).

## Applied in
- The Vector, fallback draft statements for its four directions (Sasha 2026-11-18: «так себе», the real ones come from the client's explanation in session 1, baseline in session 2):
  1. От хай-левел концептов к приземлению → «Озарение или идею я превращаю в конкретный шаг в течение недели, и он становится частью моей жизни.»
  2. Развитие ментальных привычек → «В ситуациях, которые раньше меня выбивали, я замечаю старую реакцию и выбираю новую.»
  3. Увидеть свои пробелы → «Я ясно вижу, что именно меня тормозит, и знаю, что с этим делаю.»
  4. Дальнейшее развитие уникальности → «То, что во мне уникально, я каждую неделю выражаю в делах и в работе, а не только понимаю.»
- The Crossing, client 1, closing call 2026-11-10: average 2,5 → 5,3, +113%; satisfaction 7/10. (Desired change in words and GAS verdict not yet asked; first full run: The Vector with client 1.)

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
