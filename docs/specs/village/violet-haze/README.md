# Violet haze (draft, Evolver)

Sasha, 2026-12-23 17:33 CST, voice, verbatim: «я тут в сан панчо недавно Karime увидел очень мистично дымку фиолетового цвета что это было мы так и не поняли… природное явление… фиолет дым в долина около сан панчо и я хочу чтобы мы нашли этим этой дымке место… придумай пожалуйста концепцию куда можно поставить и поставь».

Photos: `inspiration/violet-haze-1..4.jpg` (dawn and dusk over the valley near San Pancho, a lavender haze lying low among the hills).

## Concept (guess, Evolver)
- **What it is in the game:** the breath of Ether, the fifth element (its colour in `villagePlaces.ts` is already #c8b6ff, lavender). The haze is the veil between the visible village and what is still hidden.
- **When:** only at the threshold hours, on the morning and golden-hour renders (and faintly on Lunar night). Never at full day. Threshold hours = initiation hours.
- **Where:** low in the jungle folds behind the village, never over the buildings, thickest toward the upper-left gorge where the waterfall and chest sit (`../treasure-waterfall/place.md`). The haze points the way to the treasure without a pin.
- **Live behaviour (later, row 29):** it drifts slowly; when a player's chest is ready it gathers over the gorge; when they open it, it thins and the gold light shows through.
- Sketch v1: `sketch-golden-map-v1.png`. Known flaw: the generator replaced the sea horizon at the top with more hills; the final version keeps the map geometry and only adds the haze, in each light.

## Continuity rail (Sasha, 2026-12-23 17:37 CST, verbatim excerpt)
«пожалуйста не меняй то что уже работает… у нас на главном изображении видно море… когда ты будешь ставить фиолетовую дымку уже финальную то пожалуйста делай именно не меняя того как у нас выглядит деревня то есть только добавь туда фиолетовую дымку… оно сделано… во многих освещениях… убедитесь что ракурс один и тот же свет падает… под одним и тем же углом океан виден с тех же краев… мы показываем одну и ту же деревню».

Rule for every addition to the village map (haze, waterfall, chest, Town Hall, beach house): the existing renders (`public/game/village/map.webp`, Lunar map, `light/morning|day|golden.webp`) are never regenerated. Each addition is painted as its own transparent layer in the same 1024×1024 frame and composited on top, one layer per light. Check before shipping: pixel diff against the original outside the layer's mask = zero; same camera, same sun angle, sea visible behind the village on the same edges. Sketches v1 (haze, waterfall, Town Hall) are concept only and violate this rail; they never ship.
