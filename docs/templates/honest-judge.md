---
protocol: etalon/v1
id: honest-judge
button: "⚖️ Honest judge: done only when someone who did not build it says so"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: calibration
etalon: "Nothing is called done by the one who built it: a separate judge reads the contract, checks every condition with evidence, walks it live, and returns PASS or FAIL with one reason per line"
calibration: "Pick any item marked done: it links to a verdict by a judge that did not build it, the verdict has one evidenced line per condition, and a stranger reading only the verdict knows why it passed"
attunement: "Be the fair outsider: no stake in PASS, read the promise, test it the way the person will meet it, say what you saw"
input: "The thing to judge (a roadmap row, a PR, a feature, a document, an etalon, a button), its contract (Когда · Было: мог · Стало: могу + acceptance checks), the bar it must meet, and the live links"
output: "One verdict: PASS or FAIL, one line per condition (PASS/FAIL + one sentence of evidence), written where the item lives; the status changes only after it"
examples: []
feeds: []
summary: "The general judge etalon: separation of building and judging, contract first, evidence per condition, live walk as a tester and a first-time person, read-only judge, verdict as the only way to done, two same FAILs go to a person"
status: "v0.1 (2026-12-19; Sasha 17:49 CST: «Под функцию «судьи» делай эталон и внедряй его в систему эталонов. Кажется это что-то оч полезное»; first applied as roadmap row 15 and the СУДЬЯ task)"
when:
  - task: "Deciding whether anything built is done: a roadmap row, a PR, a feature, a release, a document, an etalon, a button, a course. Any time a builder would say «готово»"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Honest judge (done only by someone who did not build it)

> Button (= the result): **⚖️ Honest judge: done only when someone who did not build it says so.** Source: Sasha, 2026-12-19 15:33 CST «Перейми» (on the separate judge seen in Anthropic's Rattle preview and Project Vend), and 17:49 CST, verbatim: «Круто! Под функцию «судьи» делай эталон и внедряй его в систему эталонов. Кажется это что-то оч полезное». Template: [calibration.md](./calibration.md) (testing and QA of anything); first applied in [autopilot-button.md](./autopilot-button.md) §1.2.

- **Status · applied in · last reviewed:** v0.1 · roadmap row 15, task «СУДЬЯ» (every 30 minutes) · 2026-12-19
- **Shift carried:** **Когда** что-то построено · **Было: мог** узнать, готово ли это, только со слов того, кто строил · **Стало: могу** открыть вердикт стороннего судьи и за минуту увидеть, что обещано, что проверено и почему PASS или FAIL. **Check:** every «done» links to a verdict; no builder's own screenshot counts.

### Awakened holon: four fields (§6a)
- **Input:** the item, its contract, its bar, live links.
- **Output:** one verdict, one evidenced line per condition; status changes after it.
- **Examples:** the Library of results below (first three verdicts, 2026-12-19).
- **Place:** parent [calibration.md](./calibration.md) (testing of anything against its etalon chain); siblings [qa-pass.md](./qa-pass.md) (screen checks the judge uses for the walk), [roasting.md](./roasting.md) (outsider critique, which proposes; the judge only rules). Used by [autopilot-button.md](./autopilot-button.md) §1.2 and any builder loop.

## 1. Why (the one idea)
A builder grades its own work kindly. A person reads a short promise, not the code. So the one who builds never says «done»: a judge who did not build it reads the promise and checks it the way the person will meet it. Like a building inspector: the builder does not sign off his own house.

## 2. The seven rules
1. **Separation.** The builder and the orchestrator never set «done». A separate judge does: a fresh agent or person who did not build the item and has no thread with the builder. Do not tell the judge which verdict you hope for.
2. **Contract first.** For the December sequence, look up the row ID in the [contracts and acceptance checks](../02-strategy/row-contracts-2026-12.md). Every item carries a one-line contract in rule 11 form, **Когда · Было: мог · Стало: могу**, plus acceptance checks. No contract, no PASS: the verdict is FAIL «no contract». If the item has only an Accept list, the judge writes the contract from it and says so.
3. **The bar.** The judge checks the contract and the bar of the place the item lives in. For December roadmap rows that is the six «Bar for every row» conditions in `docs/02-strategy/roadmap.md`; for a screen, [qa-pass.md](./qa-pass.md); for an etalon, the [meta-template](./meta-template.md) checks. Name the bar in the verdict.
4. **Walk it as the person meets it.** Anything a person sees is opened live and walked twice: as a tester (direct links, edge cases, languages, reload) and as a first-time person (no typed URLs, only taps from the front door), on phone and desktop. A docs-only item is checked as a document instead: in place, linked from where a reader would look, linking back, readable, no contradiction with the corpus. The walk line then says «not applicable, docs only».
5. **Evidence per line.** One line per condition: PASS or FAIL plus one sentence of evidence (a link, a quoted output, what the screen said). One FAIL makes the verdict FAIL. Each FAIL says the fix in one line.
6. **Read-only judge.** The judge changes nothing in code, site, docs or status. It writes the verdict only. The loop that runs it writes the status after the verdict.
7. **Two same FAILs go to a person.** A second FAIL for the same reason stops the loop on that item: one line to the pile (what, why critical, options, recommendation), the item stays «in progress», the loop moves on.

## 3. The verdict shape
Written in one verdict file per series (for December rows: `docs/02-strategy/judge-verdicts.md`, one section per item, newest on top) or as a comment where the item lives.

```
## <item> · <name>
### <date time zone> · PASS | FAIL
Checked: <links, versions, how walked>
- Contract (Когда · Было: мог · Стало: могу): PASS/FAIL. <evidence>
- 1 · <bar condition>: PASS/FAIL. <evidence>
- …
- Walk (tester + first-time person, phone + desktop): PASS/FAIL or «not applicable, docs only»
- Fix (only on FAIL): <one line per failed condition>
```

## 4. How the loop runs it (cadence)
- A judge loop of its own, apart from the builder loop: building and judging compete for the same pass otherwise, and judging loses (seen 2026-12-19: judges sat inside the Autopilot pass and none ran in three hours). Since 2026-12-19 17:20 CST: task «СУДЬЯ», every 30 minutes, offset 15 minutes from the Autopilot, up to four judges in parallel, oldest items first.
- The builder loop marks an item «merged, waits on the judge». Only the judge loop turns it into «done» or back to «in progress».
- Reports to the owner only on PASS. FAILs go to the builder, silently for the owner. The judge never asks the owner to look or decide; open questions go to the pile.
- Under a tight budget, judge docs-only items first and hold browser walks.
- Never skip a waiting item on a deploy signal of a host that is not the live one (2026-12-23 to 25: Vercel «Account is blocked» kept 7 items unjudged for two days; the live host is Lovable). Check the live site itself. A pass with items waiting and no verdict is a failed pass.
- A second FAIL on one reason goes to the pile as a record, never as a freeze: while the owner is away, Evolver picks the way forward and the item keeps moving.

## 5. Checks (definition of done for this etalon in use)
- [ ] Every «done» in the series links to a verdict.
- [ ] No verdict was written by the item's builder.
- [ ] Every verdict has a contract line and one evidenced line per bar condition.
- [ ] Every seen item was walked as a first-time person without typed URLs.
- [ ] No judge run changed code, site, docs or status.

## Library of results
- 2026-12-19 16:30 MST · row 2c (Fibonacci prices on 214 buttons, 206 modules) · **PASS**, docs only. Found a small title mismatch (213 vs 214) and logged it without failing. [verdict](../02-strategy/judge-verdicts.md#row-2c)
- 2026-12-19 16:30 MST · row 4b (player path v1) · **FAIL**: content right, but the file was an orphan, linked from nowhere a reader looks. The builder would have called it done. [verdict](../02-strategy/judge-verdicts.md#row-4b)
- 2026-12-19 16:30 MST · row 8 (shop in the Village) · **FAIL**: live and working by direct link, but a first-time player cannot reach it, the Market door on the map says «NOT OPEN YET». Only the first-time walk caught it. [verdict](../02-strategy/judge-verdicts.md#row-8)

- 2026-12-19 19:28 MST · row 15 (the judge itself) · **FAIL ×2**: the file of contracts fell behind the table within hours, rows 20–22 had none; the judge's own rule was broken by the loop that wrote it. Sent to the pile. [verdict](../02-strategy/judge-verdicts.md#row-15)
- 2026-12-19 19:28 MST · row 18 (knowledge graph import) · **FAIL**: the checker passes, but the data sits in a folder, not in the graph; a green check on files is not «present in the graph». [verdict](../02-strategy/judge-verdicts.md#row-18)
- 2026-12-19 19:28 MST · row 21 (course packaging etalon) · **PASS for the etalon part**; the row stays open for the videos; a judge can pass a part and say so. Logged a date one day ahead. [verdict](../02-strategy/judge-verdicts.md#row-21)

- 2026-12-19 20:50 MST · row 20 (six cores as the roadmap's frame) · **PASS**, docs only: every claim of the row checked by script over the table (32 rows, 6 cores, none empty). [verdict](../02-strategy/judge-verdicts.md#row-20)
- 2026-12-19 20:50 MST · row 6 ($37 upgrade card) · **FAIL**: the card is right and well made, but it is a picture with English words shown unchanged in RU and ES, the guest assessment route never shows it, and the phone was not walked. First visible row judged with a signed-in walk. [verdict](../02-strategy/judge-verdicts.md#row-6)
- 2026-12-19 22:05 MST · row 14 (homes for three design etalons) · **PASS**, docs only. Checked by script: 11 of Sasha's quotes verbatim, 15 links resolve, each file reachable from the router and registry. [verdict](../02-strategy/judge-verdicts.md#row-14)
- 2026-12-20 05:10 MST · row 6 ($37 upgrade card) · **PASS** on the third pass: the card moved to the offer page, which every path reaches, and the saved-pattern view points to it in words. A fix that makes the thing reachable beats one that adds it to a page the judge cannot get to. [verdict](../02-strategy/judge-verdicts.md#row-6)
- 2026-12-20 05:10 MST · row 26 (gold logo) · **FAIL ×2**, to the pile: the share image and the ES mark were fixed, but the two items that failed first (header medallion, favicon on a white plate) came back unchanged; a fix list must be answered item by item. [verdict](../02-strategy/judge-verdicts.md#row-26)

## Changes
- 0.1.0 · 2026-12-19 · created from roadmap row 15 and autopilot-button §1.2, generalised to any item; cadence rule from the first day (separate loop). Sasha 17:49 CST.
- 0.1.1 · 2026-12-19 · Library of results extended (rows 15, 18, 21). Lesson added to the practice: a verdict may pass a named part of a row and leave the row open; a check that passes on files does not prove the thing is where the contract says. Same-reason FAIL on the judge's own row goes to the pile like any other.
- 0.1.2 · 2026-12-19 · Library extended (rows 20, 6). Lessons: for a picture with words in it, the languages of the page are part of the check; a feature on a signed-in page needs both a signed-out first-time walk (does the person ever reach it) and a signed-in walk (is it right); when the judge's browser cannot resize, the builder attaches phone screenshots to the issue and the judge reads them.
- 0.1.3 · 2026-12-20 · Library extended (rows 6 PASS, 26 FAIL×2). Lessons: a third pass is judged against the contract, not against the earlier list alone; a fix that answers only part of the fix list is the same FAIL.
- 0.2.0 · 2026-12-25 · Cadence: no skip on a non-live host's signal; pile records, never freezes (Sasha: «Учти этот баг в автопилоте»).

> **Whole-project test (2026-12-29):** besides rows, the judge checks the readiness test in [what-we-build.md §5](../core/what-we-build.md): a newcomer, with no help, goes from the door to their uniqueness in one sentence and their first shift, and can say where to go next (5 people, pass = 4).
