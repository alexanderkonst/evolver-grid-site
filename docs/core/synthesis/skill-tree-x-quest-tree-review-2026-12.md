# Skill tree × quest tree: how game design solved it (review v0.1)

Status: review by Evolver, 2026-12-16 21:20 MST, on Sasha's «да, собирай… Добрались» (21:18). Facts below are from the sources listed; the section «For us» is Evolver's guess.
Question (Sasha, 2026-12-16 19:25 CST, ВАЖНО): «Интересно как СКИЛЛ ТРИ И КВЕСТ ТРИ ПЕРЕСЕКАЮТСЯ? И относят друг к другу. Кто-то в игровой дизайне это решил?»

## Solutions found
1. **Two maps, laid over each other (Joris Dormans, Mission/Space, 2010–2012).** A level is a double structure: a mission graph (the tasks, each available, unavailable or completed, linked by strong and weak requirements) and a space graph (the places). They are related but not the same; how the mission is laid onto the space shapes the experience. Locks and keys are the glue. Source: Dormans, *Engineering Emergence* (PhD thesis, UvA, 2012), ch. 5; Dormans & Bakkes, IEEE TCIAIG 2011.
2. **Skill chains are woven into the mission (Dormans, «Integrating Emergence and Progression», DiGRA 2011, building on Daniel Cook's skill atoms).** A level first teaches a chain of skills along its tasks; after that, skills become the means for exploring and showing mastery.
3. **Zelda item loop.** Find the item → a safe room teaches it → it opens new locks → the boss is built around it → it opens old locks in the wider world. One ability key changes what the player can do everywhere, not at one door.
4. **Metroidvania critical path.** List the abilities in the order they are gained; that order is the main path. Gate places by abilities. Metroid Dread keeps the lock close to its key, so players do not get lost.
5. **Kinds of keys.** Ability keys (a tool), knowledge keys (the lock opens when the player understands; nothing in the save file changes, the player changed), state keys (one change re-maps the world), skill keys (the player became good enough). Also people as keys: a character opens a place after a favour or trust.
6. **Skill-tree gating.** Tiers stop players from taking the strongest skill first and steer them to skills that work together.
7. **One dependency graph for everything.** Keys, abilities, quest objectives and items can all be drawn as dependencies in one graph that shows what opens what (Mark Brown's «Boss Keys» diagrams; runevision 2024).

## For us *(Evolver's guess, for Sasha's synthesis)*
- Quest tree = Sasha's passed tests (the mission). Spaces of the game = the space map. Modules and Console buttons = keys.
- A test passed gives a key; a key opens the next test or space. One graph holds both trees.
- Our «shift» looks like a knowledge key: the person changed, and that is what opens the next door.
- Etalon authors are people keys: a mentor opens a door, which fits «mentors are etalon authors».

## Sources
- https://eprints.illc.uva.nl/id/eprint/2118
- https://doi.org/10.1109/tciaig.2011.2149523
- https://doi.org/10.26503/dl.v2011i1.593
- https://gamedesign.gg/articles/dungeon-design
- https://www.boristhebrave.com/2021/02/27/lock-and-key-dungeons
- https://blog.runevision.com/2024/10/procedural-game-progression-dependency.html
- https://dreamnoid.com/articles/how-to-create-your-own-metroidvania

## Sasha's reading (2026-12-16 21:19 MST, verbatim)
«у нас походу квесты, пространства (с подпространствами, магазинами, кнопками, еще что-то?) и навыки. Да, и навыки и кнопки любые это сдвиги… Три разных карты получаются? Или они схлопываются в одну вещь?»
Evolver's answer *(guess, for his verdict)*: one map, three layers. Spaces = where (ground). Quests = what to do and in what order (route). Shifts = what you can now do (keys); a skill is a shift a person carries, a button is a shift packed so others can press it. Each quest is done in a space and gives a shift; a shift opens the next quest or space.
