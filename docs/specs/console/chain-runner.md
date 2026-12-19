# Chain runner: pick a suite, press the buttons, carry the output, get an end card

Status: spec v0.1, 2026-12-19. Docs only; **no code** (issue #725, approved by Sasha 2026-12-19 01:37 MST). Template: spec-handoff + integral-synthesis. Kind: the idea of pressing a sequence is Sasha's (roadmap, «Suites of advanced buttons by role», 2026-12-08); every field below is Evolver's guess until he confirms.

Reads: [button-suites.md](../../core/synthesis/button-suites.md) (what a suite is), [button-types.md](../../core/synthesis/button-types.md) (what an In or Out type means), [technology-buttons-2026-12.md](../../core/synthesis/technology-buttons-2026-12.md) (the 213 buttons, one row each). The runner reads those files; it does not copy them. The existing five-button chain in [my-ai/console-v1.md](../my-ai/console-v1.md) is one hand-built instance of the same idea.

## 1. In one sentence

A person picks a suite; each button in it shows what it needs and what it gives; the output of one button is carried into the next; at the end the person holds one card.

## 2. The four screens

1. **Pick a suite.** A list of the suites from `button-suites.md`: name, one line of plain words, how many buttons, **entry condition** («you can start if you have …»). One tap picks one. If the person's profile does not meet the entry condition, the suite shows what is missing instead of hiding.
2. **Press a button.** One button per screen. It shows three things, in this order: *you come with* (the In type, filled with what the runner already holds), *you leave with* (the Out type), and the one press. Wording is the inventory's «you come with … → you leave with …» line, ≤12 words each side.
3. **Carry.** The output shows as a card. The runner keeps it and passes it to the next button as that button's input. The person may edit the card before it moves on; the edited card is what travels.
4. **End card.** After the last button: one card with what the person now holds (the suite's «what you hold at the end»), the list of cards made on the way, and the date. Nothing is sent anywhere without the person's yes.

## 3. What the runner holds

| Item | Meaning |
|---|---|
| `suite` | which suite is running (its id from `button-suites.md`) |
| `step` | which button is next |
| `cards` | one card per pressed button: Technology number, Out type, the content, edited or not |
| `held` | the card handed to the next button; its type must equal the next button's In type |

One run is one list of cards; nothing else is stored by the runner.

## 4. The rule for connecting

Before showing button N+1, the runner checks the type rule of [button-types.md §3](../../core/synthesis/button-types.md): the Out type of N equals the In type of N+1, or N+1 takes `whole`. Three outcomes:

| Check | The runner does |
|---|---|
| types match | shows the next button with the card already in place |
| types do not match, the suite names a *bridge* (a flagged break in `button-suites.md`) | asks the person the one question that supplies the missing thing, then continues |
| types do not match, no bridge named | stops and says which two buttons do not connect; does not invent a link |

Lenses (In type `lens`) are not steps. A lens in a suite is shown once at the start of its section as «look this way first» and sets the view; it carries no card.

## 5. Where it lives

Each suite lives in the three places Sasha named for every module (roadmap, «holonic app store», 2026-12-07): in the game, in My AI, in its own meta-module. The runner is the same in all three; only the entry differs. `button-suites.md` says for each suite which meta-module it belongs to first (the game, the My AI console, or a meta-module such as the Training Center).

## 6. Not in this version

- No scoring, no streaks, no ranking of people by what they pressed.
- No automatic sending of cards to other people (an outbound act needs Sasha's yes per [CLAUDE.md](../../../CLAUDE.md), and the person's own).
- No new buttons. The runner runs the buttons the inventory lists; a missing button is a question for Sasha, not for the runner.
- No code, no Supabase tables, no `src/` change: this file is the spec a later task builds from.

## 7. Check that it works *(for the later build)*

A person who has never seen the library picks a suite, presses every button, and at the end card can say in their own words what they now hold; and for each step they can say what went in and what came out (Technology 213, phenomenology as proof: the felt report is the check).
