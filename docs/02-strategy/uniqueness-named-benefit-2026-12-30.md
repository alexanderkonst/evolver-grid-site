# Uniqueness in one sentence: the Named Benefit (draft, Evolver)

Status: draft, Evolver's guess. Kind: answer to Sasha's question. Home: this file. Related: Technology 217 (Named Benefit for the Reader) in docs/01-vision/phase_shift_technology_library.md.

## Sasha's question (2026-12-30 14:05 MST, verbatim essence)
«Вот когда человек называет свою уникальность одним предложением, что это за сдвиг? В чем для человека выгода? … если я буду кому-то писать: упакуем твою уникальность в одно предложение, то как мы ответим на вопрос, хорошо, а что с этого человеку?»

## Evolver's reading (draft)
- Form of the shift: uniqueness goes from a fog («я много чего умею») to one sentence.
- Essence: from «I can't say what I'm for» to «I know what I'm for, and others can repeat it without me».
- Analogy: an address. Without an address, letters don't arrive, however good the house.

What changes in life:
1. Others can recommend you correctly. A sentence travels without you; word of mouth starts to work.
2. Saying no becomes easy. The sentence is a filter for offers, clients, projects. Energy goes where you are strongest.
3. Price stops being a comparison. One of a kind is not compared, so no price war.
4. Your AI and your team can act for you. The sentence is an instruction: bio, offers, posts, who to look for.
5. Inside: calm. Less proving, faster decisions.

Candidate line (draft): «Упакуем твою уникальность в одно предложение, чтобы тебя находили, рекомендовали и платили за то, в чём ты лучший.»
EN draft: «One sentence for your uniqueness, so people find you, recommend you and pay you for what you do best.»

## v2 after Sasha's correction (2026-12-30 14:48 MST)
Sasha, verbatim essence: «Ты свел в одно одну фразу того, что человек уникально хорошо делает, и … уникальный бизнес упакованный в одну фразу. … это очень разные вещи. … До того, чтобы монетизировать уникальность, нужно еще проделать путь достаточно серьезный … речь идет о том, чтобы вытащить эскалибур. … разделить, и … задать себе этот самый вопрос … по отдельности для каждой.»
Status: v1 above superseded (it mixed the two). Draft, Evolver.

### A. Uniqueness in one sentence (what the person does uniquely well)
- Form: one sentence naming the gift. Essence: from guessing who I am to knowing it.
- Shift: from measuring myself by others' yardsticks to my own compass.
- Benefits: (1) a compass for choices: which work, roles, learning to say yes to; (2) energy: more of what gives flow, less of what drains; (3) self-recognition: stop comparing, stop proving; (4) people close to you see you and can ask you for the right thing; (5) your AI knows who you are and helps in that direction.
- Main: the compass. Candidate line: «Назовём твою уникальность одним предложением, чтобы ты перестал угадывать, куда тратить себя.»

### B. Unique business in one sentence (Excalibur pulled out)
- Form: one sentence: for whom, what changes for them, through my gift. Essence: from «I have a gift» to «my gift is something people can ask for and pay for».
- Benefits: (1) people can recommend you correctly, a sentence travels without you; (2) price stops being a comparison; (3) easy no to the wrong clients; (4) AI and team can sell for you; (5) the gift starts to feed you.
- Main: being recommended and paid. Candidate line: «Вытащим твой Эскалибур: уникальный бизнес в одной фразе, чтобы тебя рекомендовали и платили за то, в чём ты лучший.»

A comes first: without a named gift there is nothing to pack into a business.

## v3: roast, myth (Sasha 2026-12-30 14:58 MST: «Прожарь… не философский ли это камень?… какой МИФ… Сделай новую версию… оба лендинга»)
Draft, Evolver.

### Roast of v2
1. A's benefits are inner and soft (compass, calm). A stranger asks: «so what changes on Monday?» Need one concrete scene: the next yes/no you make differently.
2. «Перестал угадывать, куда тратить себя» is clever but abstract. Proof is missing: who has done it and what changed.
3. A and B share benefits (AI helps, easy no). Overlap blurs the line Sasha drew. A's AI line should be «AI knows who you are»; B's «AI sells for you».
4. B promises money («платили»). Without the path between gift and offer this sounds like a get-rich claim. Say the honest bridge: one sentence is the start of the offer, not income.
5. «Компас» and «Эскалибур» are mixed metaphors. If B is a myth object, A needs a myth object of the same weight.
6. No reader in the text. Who is it for: a founder in fog, a professional who changes careers? Name the reader on each landing.

### Myth
- Philosopher's stone: points to transmutation, turning lead into gold. That is the whole path (gift → business → life), not the naming moment. Not the one-sentence uniqueness.
- Proposal: the Holy Grail. Same Arthurian cycle as Excalibur. Sword = function (the rim, what you do in the world); Grail = essence (the cup, what you carry inside). Matches our rule rim = function, inside = essence. Percival heals the wasteland only when he asks the question «whom does the Grail serve?»: naming the gift is that question answered.
- Mechanism under it: the true name (Earthsea, Rumpelstiltskin): naming gives power over the thing named.

### Built (2026-12-30 15:20 MST, Evolver; not published, Sasha publishes)
- `/uniqueness` (A, the Grail) → button «Name my uniqueness» → `/grow/uniqueness`. `/unique-business` (B, Excalibur) → button «Pull my Excalibur» → `/game/stone`. Both say A comes first and link to each other.
- Code: `src/pages/NamedBenefitLanding.tsx` (one layout, sections: hero → shift → heart/mind/belly → Monday scene → benefits → myth → order → closing), `UniquenessLanding.tsx`, `UniqueBusinessLanding.tsx`; copy only in `src/locales/{en,ru,es}/common.json` (`uniquenessLanding`, `uniqueBusinessLanding`).
- Roast v3 fixed: one Monday scene per page (#1); reader named in each hero (#6); no shared benefit (A: «your AI knows who you are», B: «your AI and team sell for you») (#3); B says «can recommend / can pay» and «one sentence is not income, it is the start of your offer» (#4); Grail on A, Excalibur on B (#5). Open: #2 proof (no verified testimonial in hand, none invented).
- Trace: Template: module-form §12.2 + §12b, Technology 217, course-landing voice, interface-etalon P1–P3, linguistic-etalon (A/B terms). Template change: none.
