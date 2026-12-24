# R5b: AI one-next-thing, part 2 (pick rule fed by the moon call and the Uniqueness line)

Status: ready (Autopilot 2026-12-24 14:20 MST; Sasha is on holiday and decided the autopilot builds without readbacks: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»).

## 1. Serves
Roadmap December sequence, row 5 («AI one-next-thing»); player path, Quest Board.

## 2. Intent
The card must offer the one step that is next for this player on their own line, not a generic one.

## 3. End state
`pickNextThing(state)` on the Quest Board card picks: (a) an open moon call of the current lunar round (row 4.3); else (b) the next unfinished step on the player's Uniqueness line (row 4.4); else (c) the v1 pick. The model writes only one sentence «why now»; fixed fallback sentence per item type when the call fails or takes over 3 s. The card UI is unchanged.

## 4. Sasha's words
- 2026-12-19 05:48 MST: «да, поставь задачу в roadmap» (the card: a rule in code picks, the model writes one sentence why now; stays until «Взять» or «Позже», no new one while it hangs).
- Row 5 text: «feed it from the Uniqueness line (4.4) and make it the moon call (4.3)».

## 5. Terms
See [glossary](../canon/glossary.md): Uniqueness line, moon call, Quest Board.

## 6. Context
v1: PR #739 (/game/journey; grep "OneNext" / "one-next-thing"). 4.3: PRs #855, #857. 4.4: PRs #851, #887. Issue #910 holds the full spec with per-string requirements.

## 7. Done when
1. Build passes; only known old QA failures may stay red.
2. Unit tests for `pickNextThing` (3 branches, ties) and for «no new card while one hangs».
3. 375 px screenshots of the card for each branch, RU/EN/ES strings present, including fallbacks.

## 8. No-gos
No card UI redesign; no change to `supabase/functions/mcp/index.ts`; no secrets; no prices touched.

## 9. Open questions
None blocking. Tie in (b): take the step with the lowest Fibonacci price (Hark, inferred).

## 10. Readback log
«Понял так: карточка предлагает один следующий шаг с моей линии Уникальности или зов луны ради точности «почему сейчас»; готово, когда тесты и скриншоты по трём веткам; не трогаем вид карточки.» Autopilot-approved 2026-12-24 14:20 MST.
