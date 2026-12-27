# RQA · Old QA reds: make the PR checks honest again

**Status:** ready for Codex as of 2026-12-27 10:30 MST (Autopilot). **Serves:** every row: while four old tests stay red, each merge needs a manual read of the logs.

Contract (rule 11): Когда строитель открывает PR · Было: мог получить красные проверки от старых тестов и не отличить их от своих · Стало: могу видеть зелёную проверку, когда PR ничего не сломал.

Failing on every recent PR (also on pure docs PRs):
1. `tests/waterfall-956.spec.ts:36` "Waterfall at 360px with guest / saved talent": strict mode violation, `getByRole('button', { name: 'Open the chest' })` resolves to 2 elements. Fix: make the locator specific (first visible one) OR remove the duplicate button if it is a real duplicate for the player; decide by reading Village.tsx and write the reason in the PR.
2. `tests/clock-parity.spec.ts:39` "every place draws the same clock; only the stage lacks the open icon": read why the stage now draws the village's clock; update the test to the current design or fix the stage, whichever matches docs/specs (clock etalon).
3. A Co-working test where the `/Co-working/i` label sits under the dial (label box overlaps the dial box at 1408 px): find the spec, check whether the label really overlaps visually; fix CSS if yes, else fix the assertion.
4. `docs/assets/infographics/kit/test_kit.py::test_parsers_see_every_card_in_both_places`: the TS registry misses toe-01..toe-25 while book.yaml lists them. Fix the parser or register the cards; do not delete cards.

Rules: change tests only where the old assertion is wrong; never weaken a check that guards a player-visible behaviour. Do not touch supabase/functions/mcp/index.ts. One PR titled «RQA: old QA reds fixed», do not merge. Done when `npx playwright test` on phone, tablet and desktop is green for these specs and `python3 docs/assets/infographics/kit/test_kit.py` passes.
