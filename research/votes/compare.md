# Etalon run vs Technology 203 draft (v2)

Compared: `docs/01-vision/phase_shift_technology_library.md` §«Technology 203: The Vote After the Path», «The rule (simplified synthesis, v2)», six rules.
Etalon combo used: integral-synthesis (engine) + subtraction-loop (cut pass) + holonic-prism (one sentence) + linguistic-etalon (name) + roasting (short). Picked via template-router.md. Full run: [synthesis.md](./synthesis.md).

## What the run confirms (5 of 6 draft rules)
| Draft rule | Verdict | Evidence |
|---|---|---|
| 1. Categories in both stores | confirmed (I1, 10/11 exemplars) | S1 |
| 2. Upvote only, no downvotes, no stars | confirmed for a curated catalogue; downvotes parked as "conditional on open submissions" | S10, S12; Muchnik: negative herding self-corrects |
| 3. One account, one vote, can be taken back | confirmed | S2 (Reddit, SO undo) |
| 4. Vote after the path, no self-vote | confirmed, and it turns out to be the **strongest element** of the whole (score 8, answers I2, I3, I4) | S3, S5 (Steam, Amazon, Udemy, HN `P-1`) |
| 6. Real result next to the count | confirmed; also the shield against herding | S8; Muchnik 2013 (+25% final rating from one fake positive vote) |
| Name «The Vote After the Path» | confirmed: *votum* = a solemn pledge; a vote given after a walk is the word's living function | etymonline |

## What it changes
1. **Rule 5 «Best» and «Rising» (votes divided by age) → one order by the share of walkers who lifted.** HN and Reddit gravity is built for thousands of new items a day; with tens of items, votes divided by age mostly sorts by newness. Steam (% positive among buyers who played), Udemy (recent window, last 10 if few) and the Wilson bound give a better answer: share among those who used it, guarded at small numbers.
2. **The count reads "N of M who finished" instead of a bare total.** The gate already gives us the denominator; a bare total hides it. Every number mirrors a real act.
3. **"New" instead of a number under 5 finishers.** The item shows "New" and stands first in its category until 5 people finish it. This answers "good new things get seen" without an age formula.

## What it adds
1. **Asked once, right at the result** (Steam after playtime, Udemy after 12 to 15 minutes, Apple "at the end of a sequence they successfully complete"). The draft said who may vote, not when we ask.
2. **The running count is not shown while asking** (to test; two controlled studies on herding, no platform precedent).
3. **We never ask, pay or reward for lifts**, and neither may creators (Product Hunt, Steam, Amazon). The draft banned only the self-vote.
4. **One category list for both stores** (proposed, decision D1): a course and a button for the same need stand together, so the next step shows (Tech 202).

## What it cuts
- «Rising» view and its formula; the two-tab layout (one order is enough).
- The «Stack Overflow reputation, later phase» row stays parked, now with a reason: reputation concentrates power (Digg v4, 56% of the front page from power users).
- From the draft's "what works where" table: App Store row becomes a reason, not a candidate (stars had to be replaced by weighting at Amazon and Udemy).

## Proposed replacement text for «### The rule (simplified synthesis, v2)»

```markdown
### The rule (simplified synthesis, v3)
*Sasha, 2026-12-11 22:58 MST: «ну не как на реддит, а давай упрощенную систему сделаем сделав интегрльный глубокий синтез выигрышных решений».*
*v3 from an Integral Holonic Deep Synthesis run (etalons: integral-synthesis + subtraction-loop + holonic-prism + linguistic-etalon + roasting), 11 exemplars, 2026-12-11. Full run: research/votes (synthesis.md).*

**One principle:** count only testimony of a walked path. Every number mirrors a real finished act.

**What works where (the winning solutions):**
| System | What wins | What we take |
|---|---|---|
| Reddit, Steam, Udemy | categories (subreddits, tags, course categories) | one category per item, one list for both stores |
| Steam, Amazon, Udemy | only people who played, bought or watched count; asked right after use | vote only after the path; asked once, at the result |
| Hacker News, Product Hunt | the maker's own vote removed; asking for upvotes is banned | no self-vote; we never ask, pay or reward for votes |
| Steam, Udemy, statistics (Wilson) | share of positive among users, guarded at small numbers | order by the share of walkers who were helped; "New" under 5 |
| Science 2013 (Muchnik, Aral, Taylor) | a visible positive number herds (+25%) | a real result next to the number; the count is hidden while you vote |
| Hacker News, Reddit | votes divided by age | not taken: built for a news stream, not a small catalogue |
| Stack Overflow, Product Hunt | reputation-weighted votes | not taken: hidden rules, power users (Digg) |
| App Store, Amazon | stars | not taken: had to be replaced by weighting models |

**Our simplified system: five rules.**
1. **Categories.** One category per item, the same list in Shift Shop and the Console, so a course and a button for the same need stand side by side.
2. **Upvote only.** One account, one upvote per item, and it can be taken back. No downvotes, no stars.
3. **Vote after the path.** Only an account that got its result from the button or finished the course can vote. We ask once, right at that moment, without showing the current count. The creator cannot vote for their own item, and nobody may ask, pay or reward for votes.
4. **One order: helped N of M.** Each item shows how many of those who finished it upvoted it («helped 37 of 52»). A category is ordered by that share (for builders: the lower bound of the 95% Wilson interval). Under 5 finishers an item shows «New» instead of a number and stands first.
5. **Next to the number, the real result:** the anonymous examples from Technology 202. The number says how many it helped, the example shows how.
```

Also update «In one line» (optional): «two stores, one law: categories sort, people who walked the path lift, and each item shows how many walkers it helped and what it gave one of them.»
