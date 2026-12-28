# Root-cause clusters, walk 2026-12-28
value = Σ(severity weight × station weight) × reach factor, per player-walk §9. Effort S/M/L.

| Id | Root cause | Findings | Value | Fix level | One fix |
|---|---|---|---|---|---|
| R1 | Too much half-built surface: spaces, quests and offers shown before they live | F06 F07 F08 F09 F10 F11 F33 | 71 | canon + code | **Subtract**: show a player only what is alive for their stage; locked/empty places leave the map until they open; Live Room and Café show the next real circle; title menu keeps only game items. Needs Sasha's word on what stays (canon). |
| R3 | The shell does not know where the player is | F04 F12 F13 F14 F15 F16 F17 F18 | 70 | code | One place registry (name, route, state, help line) that the rail, sidebar, map, titles and back links all read; Esc closes only; auth respects mode and return. |
| R2 | Reveal moment collapses into instructions | F01 F02 F03 F38 | 48 | core flow (design allowed during leave, copy/meaning untouched) | Paste screen redesigned: what you get, how long, three steps, prompt collapsed; an exit back to the village; fix the broken sentence. |
| R6 | Not one world, not one hand | F29 F30 F31 F32 | 40 | design | Map label plates and attached status; phone pin layout incl. Stone; Forum, auth, shop, collectives into the world's shell and art. |
| R7 | Keyboard and dead controls | F34 F35 F36 F37 | 38 | code | Focus order, focus ring, trap in dialogs, remove hidden duplicates; wire or remove My AI; fix tour close. |
| R5 | Language incomplete | F24 F25 F26 F27 F28 | 38 | code | Title screen, reveal frame, intro, titles, alt text into RU/ES; string pass. |
| R4 | Memory and state incoherent | F05 F19 F20 F21 F22 F23 | 36 | canon + code | One resume move for returners; one level rule (canon question); matches from real residents; skeletons; intro persistence. |
