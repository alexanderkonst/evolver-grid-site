# R5c: AI one-next-thing, part 3 (Quest Board answer reaches the navigation previews)

Status: ready (Autopilot 2026-12-25 03:15 MST; Sasha is on holiday and decided the autopilot builds without readbacks: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»).

## 1. Serves
Roadmap December sequence, row 5 («AI one-next-thing»), follow-up P2 of PR #913; issue #914; open PR #916 (and #915).

## 2. Intent
The player sees the same one move everywhere: the Quest Board call, the map, the rail chip and the pane row.

## 3. End state
When a guest or player answers the moon call on the Quest Board, every mounted navigation preview (the `useMoonCall` instances used in `src/.../usePlaceStates.ts`) shows that same answer at once, with no reload. One call, menu folded, one per moon, answers edit the same record. The card UI is unchanged.

## 4. Sasha's words
- 2026-12-19 05:48 MST: «да, поставь задачу в roadmap» (row 5).
- Row 5 text: «make it the moon call (4.3)».
- 2026-12-19 05:34 MST: «полностью автономной, и не требовать никакого инпута от меня».

## 5. Terms
See [glossary](../canon/glossary.md): moon call, Quest Board.

## 6. Context
PR #913 merged (one Quest Board call, map, rail chip and pane row name the same move). Open PRs #915 and #916 try the sync; both fail only their own `tests/moon-call-852.spec.ts:37` (guest 390 and 1280 widths, `toBeVisible` fails). Fix on the branch of PR #916: the component or the test, so the guest flow passes. Close #915 as superseded once #916 is green.

## 7. Done when
1. Build passes; `tests/moon-call-852.spec.ts` passes on all 4 QA projects; only the two known old QA rows may stay red.
2. Unit or e2e test: answer on the Quest Board, then the map, rail chip and pane row show the same answer.
3. 375 px and 1280 px screenshots of the Quest Board and one navigation preview, RU/EN/ES strings unchanged.

## 8. No-gos
No card UI redesign; no change to `supabase/functions/mcp/index.ts`; no secrets; no prices touched.

## 9. Open questions
None blocking.

## 10. Readback log
«Понял так: ответ на зов луны на Quest Board сразу виден на карте, чипе и панели ради одного хода везде; готово, когда тест moon-call-852 зелёный и скриншоты есть; карточку не перерисовываем.» Autopilot-approved 2026-12-25 03:15 MST.
