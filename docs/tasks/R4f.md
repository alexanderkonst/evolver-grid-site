# R4f · Practice lives only in the library (remove the daily practice card everywhere else)

**Status:** ready (Autopilot 2026-12-25 08:45 MST; Sasha is on holiday: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»)
**Serves:** [December sequence, row 4](../02-strategy/roadmap.md) (the «one 15-min practice a day» part).

## Intent
Sasha's correction: practices live only in the library of transformational practices, nowhere else.

## Sasha's words
- 2026-12-25 09:28 CST: «Да. Практика живет только в библиотеке транслформационных практик, больше ригде. Как подучилось такое своеволие?»
- 2026-12-25 09:32 CST: «Ни в эквилибриум, и никуда (!) кроме самой библ траснф. Практик»
- 2026-12-19 06:05 MST (the original line, misread by Evolver): «15 мин трансформационных практик в день (у нас есть библиотека с кнопками прикольная!)»

## Task
1. Remove `DailyPracticeCard` (src/modules/equilibrium/components/DailyPracticeCard.tsx) from `src/modules/equilibrium/EquilibriumV2Page.tsx`; delete the component and `src/modules/equilibrium/__tests__/dailyPracticeCard.test.tsx`. Equilibrium must look exactly as row 19 left it (git history before the card was added is the reference; restore the layout, spacing and order of the remaining blocks).
2. Remove the route/surface `TodaysPractice` (src/pages/spaces/transformation/TodaysPractice.tsx and its entry in src/App.tsx): no «today's practice» page; redirect its old path to the library of transformational practices.
3. Grep `src/` for any other practice card, offer, nudge or link outside the library itself (Quest Board, Today, AI one-next-thing card of row 5, Village panes). Remove them. The AI one-next-thing card must never offer a practice.
4. Do not touch the library of transformational practices itself, nor `supabase/functions/mcp/index.ts`.
5. Move docs/specs/equilibrium/daily-practice-2026-12.md to a one-line stub saying: withdrawn 2026-12-25, practice lives only in the library.

## Done when
1. `grep -ri "DailyPracticeCard\|TodaysPractice" src/` returns nothing; build passes; tests pass except the two known old QA rows.
2. Screenshots before/after of /build/equilibrium at 375 and 1280 px (RU/EN/ES unchanged otherwise); after = row 19 look.
3. The library still opens and its buttons work.

## No-gos
No new practice surface. No redesign of Equilibrium. No secrets.

## Readback log
«Понял так: практика только в библиотеке, карточка из Equilibrium и везде убрана, ради слов Саши «никуда кроме библиотеки»; готово, когда grep пуст и Equilibrium как в строке 19; не добавляем ничего нового.» Autopilot-approved 2026-12-25 08:45 MST.
