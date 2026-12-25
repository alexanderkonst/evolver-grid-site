# D9c: Console visual design, judge-FAIL #3 fixes (ghost blob, accessible names, tap ring)

Status: ready (Autopilot 2026-12-25 06:25 MST; Sasha is on holiday and decided the autopilot builds without readbacks: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»).

## 1. Serves
Roadmap December sequence, row 9 («Console visual design»); issue #917; continues #761; verdict docs/02-strategy/judge-verdicts.md#row-9. Parent card: [D9](D9.md) (its «draft» status is the 2026-12 design readback; this card covers only the fixes below).

## 2. Intent
The console screen stays clean after the tour or a panel closes, reads right to screen readers, and answers a tap at once.

## 3. End state
On /console/preview (EN, RU, ES; 390 px and desktop): no blurred grey ghost after the tour or instrument closes or mid-page while a panel is open; the mistakes list has separators in its accessible names; a dial station tap shows a ring for about 150 ms before its panel opens; all tap targets are at least 44x44 at 390 px.

## 4. Sasha's words
- 2026-12-19 05:34 MST: «полностью автономной, и не требовать никакого инпута от меня».
- Row 9 text: «Console visual design: deep integral synthesis, then design, then build».

## 5. Terms
See [glossary](../canon/glossary.md): Console.

## 6. Context
Issue #917 holds the exact four fixes (copy them as the checklist): (1) unmount or hide the leftover blur/backdrop/spotlight layer on close; (2) separator (' — ' or '. ') in the aria-label of the mistakes list, EN/RU/ES; (3) tap ring ~150 ms on the tapped dial station before the panel opens; (4) PR comment with measured hit areas at 390 px.

## 7. Done when
1. Build passes; existing tests pass; only the known old QA rows may stay red.
2. Screenshots at 390 px and 1280 px, EN/RU/ES, after close and with a panel open: no ghost.
3. A test or measurement shows the aria names with separators and the ring on tap.
4. Hit areas at 390 px attached as a PR comment.

## 8. No-gos
Nothing else changed; no change to `supabase/functions/mcp/index.ts`; no secrets; no prices touched.

## 9. Open questions
None blocking.

## 10. Readback log
«Понял так: убрать серое пятно после закрытия консоли, разделители в названиях для экранных читалок и кольцо при тапе по станции ради чистого экрана; готово, когда скриншоты чистые и тесты зелёные.» Autopilot-approved 2026-12-25 06:25 MST.
