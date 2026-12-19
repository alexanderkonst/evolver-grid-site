# Community voting in a catalogue: frame, corpus, invariants

Template: integral-synthesis v0 (compact run, small domain) · combo: integral-synthesis + subtraction-loop + holonic-prism + linguistic-etalon + roasting (see synthesis.md §0) · Date: 2026-12-11 · Keeper: Evolver (Hark)

## 1. Frame (§4)
- **Domain as a function:** how a person in a catalogue finds what really helped people like them, and how a person who walked an item's path says "this helped me", so the catalogue orders itself without ads, money or us.
- **Target whole:** two stores of one platform (FindYourTopTalent / Evolver): **Shift Shop** (Магазин Изменений, courses and shifts, the person gets a change in themselves) and **the Console** (app store of AI skills: buttons / etalons that take inputs and give a unique result). Serves: the Holonic App Store (Tech 188), the Packaged Shift (Tech 187). Carried by: each etalon's four answers Input · Output · Examples · Place (Tech 202).
- **Canon:** Tech 203 «The Vote After the Path» (draft v2, Sasha «ГЕНИАЛЬНО», «вообще - ОГОНЬ!», 2026-12-11 22:48 to 22:57 MST); Tech 202 examples anonymous by default (binding, Sasha 22:20 MST). Standing rule: no number that mirrors no real act.
- **Seed (Sasha, verbatim):** «мало того, что мы сделаем категории. МЫ СДЕЛАЕМ АПВОУТС КАК НА РЕДИТЕ!!!!!! ... с одного аккаунта - 1 апвоут» · «ну не как на реддит, а давай упрощенную систему сделаем сделав интегрльный глубокий синтез выигрышных решений».
- **Current state:** nothing built; the mechanic exists only as Tech 203 text and a roadmap block «Upvotes in both stores» (2026-12-11). Catalogue size today: tens of items, not thousands (Judgment, from the stores' stage).
- **Acceptance walk:** a stranger opens a category in either store, picks an item in under 10 seconds by seeing how many of those who finished it were helped and one real result; after finishing it, they are asked once, lift it in one tap, and see it counted.
- **Thresholds:** ubiquity ≈70% of corpus; 5 to 7 core invariants (small domain); detail budget per item card: one number + one example.
- **Out of scope:** written reviews and comments, creator reputation, payouts to creators, search.

## 2. Corpus (§5): 11 sources, 5 clusters
| # | Exemplar | Cluster | Role |
|---|---|---|---|
| 1 | Reddit | social news / communities | core |
| 2 | Hacker News | social news | core |
| 3 | Product Hunt | launch catalogue | core, closest (catalogue of products) |
| 4 | Steam user reviews | store, verified use | core, closest (store) |
| 5 | Amazon reviews (Verified Purchase, helpful votes) | store, verified use | core |
| 6 | Udemy course ratings | course catalogue | closest (Shift Shop) |
| 7 | Hugging Face Spaces likes + Trending | AI app catalogue | closest (Console) |
| 8 | Stack Overflow votes | Q&A, reputation | core |
| 9 | App Store ratings | store, stars | core |
| 10 | GitHub stars | one-tap signal | negative (fake stars) |
| 11 | Digg v4 | social news | negative (power users, collapse) |
| C | Muchnik, Aral, Taylor 2013 (Science RCT); Salganik, Dodds, Watts 2006 (MusicLab); Evan Miller (Wilson bound) | out-of-domain controls | evidence on herding and small numbers |
Coursera and Letterboxd left out: Udemy covers courses with a published rule; Letterboxd adds no rule not already present. Saturation: the last three sources (HF, GitHub, App Store) brought no new task.

## 3. Invariants (§7)
| ID | Invariant (need) | User's question | Common denominator | Forms seen | n/11 | T1 to T7 | Verdict |
|---|---|---|---|---|---|---|---|
| I1 | Narrow the field | "Where are things for my need?" | a bounded space per need | subreddits, Steam tags, Udemy categories, HF tasks, PH topics, SO tags | 10/11 (not HN) | pass all; T3: none needed | **core** |
| I2 | Say "this helped" cheaply | "How do I give back in one tap?" | a one-tap, one-per-person signal | upvote, like, star, recommend, helpful | 11/11 | pass | **core** |
| I3 | Only real users of it count | "Did these people actually use it?" | eligibility tied to real use or real stake | Steam playtime + purchase for score, Amazon Verified Purchase + $50 spend, Udemy course consumption, SO 15 rep, PH 0-weight new accounts | 7/11 (not Reddit, HN, HF, GitHub) | T3 strong: GitHub fake stars, Digg | **core** |
| I4 | Nobody games it | "Can this be bought or self-pushed?" | self-vote removed, soliciting and paying banned, anomalies removed | HN P-1, PH "never ask", Steam bans paid reviews and off-topic bombs, Amazon no compensation | 9/11 | T3: Digg, GitHub | **core** |
| I5 | Good new things get seen | "Is this just the old winners?" | new items get exposure before they have votes | HN gravity, Reddit hot, HF trending, Steam 30-day score, Udemy 90-day window, Amazon recency weight | 8/11 | T4: Salganik (cumulative advantage) | **core** (form is open, see solutions S6 vs S7) |
| I6 | Don't trust tiny numbers | "Is 1 of 1 better than 80 of 100?" | a guard at small n | Steam overall needs 10 reviews, Udemy uses last 10 if fewer in 90 days, Apple warns few ratings deter, Wilson bound | 5/11 + control | T4: Miller | **child of I5/I7** (folded into the ordering rule) |
| I7 | See why it helped | "Helped how?" | the number is accompanied by concrete testimony | review text (Amazon, Steam, Udemy, App Store), comments (PH, Reddit) | 8/11 | T3: Muchnik (numbers alone herd) | **core** |
| V1 | Reputation-weighted votes | "Is this voter trustworthy?" | | SO, PH | 2/11 | fails T1 | **conditional** on open, large, abused catalogues. Parked |
| V2 | Downvote / negative rating | "Can I warn others?" | | Reddit, SO, Steam, stars | 6/11 | T2 passes, but T7: our catalogue is curated, no open submissions to bury | **conditional** on open submissions. Parked |
Found through the open question: **I3 (only real users count)** was not in Sasha's seed; it came from Steam, Amazon and Udemy. And a sub-finding of I2: the moment of asking (Steam prompts after playtime, Udemy after 12 to 15 min, Apple "at the end of a sequence they successfully complete").

**Order:** I1 narrow → I7 see why + I5 / I6 order → choose and walk → I3 earn the right → I2 lift → I4 kept clean.
