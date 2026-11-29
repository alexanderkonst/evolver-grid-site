# Etalon audit v1 · every Book card against Style etalon v1.0 · Wizard W1–W6 (2026-11-28)

Template: [infographic v2.2](../../../templates/infographic.md) (Wizard W1–W6, Style etalon v1.0) · Issue #604 · Request: Sasha, 2026-11-28 15:14 MST («Да, делай. И примени шаблон (визард) инфографики ко всей инфографике. Затем поставь последнюю версию на Книгу на платформе.») · Objects: all 67 cards of [book/book.yaml](../../../assets/infographics/book/book.yaml), chapter 1 first.

**Scope of this pass: the text layer.** Etalon-check lines 1, 2, 4, 5, 7, 8 were run on every card and fixed using only words already on the card, in its BOOK.md entry, its spec comments or its section claim. Lines 3 (figure is one full-colour natural form) and 6 (the reader is in the picture) are the **photo wave**: figures are untouched in this PR. **Photo wave 2 (issue #607, 2026-11-29): ADP A01, A02, A03, A05, A06, A07, A08 now carry full-colour photo figures (as B01 to B03), so L3 and L6 read ✓ for these seven; every other card is still waiting.** Line 9 (side by side with the etalon sheet) is judged after the photo wave.

How each line was read:
- **L1** title alone gives the shift (a claim with a verb). Where the title was a topic, the card's own strongest claim became the title and the topic moved to the eyebrow. Titles that already were claims are unchanged.
- **L2** eyebrow = topic · source (series word alone is not enough). Source = the section or the named origin.
- **L4** labels on the figure short; `~` = lint passes (labels ≤ 3 words) but some sub-labels under the labels are sentences. They belong to the figure, so they stay for the photo wave. Empty label slots that exist in specs (ideal-client-07 «Transcripts», noosphere-2 «founding», fmf-18 phases without a note) are not drawn and cannot be filled without inventing words.
- **L5** caption says how or why and does not repeat the title (lint `title-caption` PASS on every card).
- **L7** attribution on the card when the idea is someone's; `n/a` = the idea is Sasha's own or the card names its sources in its body.
- **L8** invariants: lint `footer`, `numbering`, `assets` and the M4 centre-line test; `n/a` for the as-is drawing.
- ✓ pass · ✗ fail, left · ~ partial · n/a not applicable.

## Cards
| id | title before → after | L1 | L2 | L4 | L5 | L7 | L8 | L3 · L6 · L9 | changed | left |
|---|---|---|---|---|---|---|---|---|---|---|
| A01 | «Activate Your Dormant Potential» → «Growth is waking what is already inside you» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, figure → photo (#607) | waivers: words |
| A02 | «Dormant Potential» → «Growth is not building from scratch» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, figure → photo (#607) | - |
| A03 | «Growth Acceleration Cycle» → «Each turn makes the next one easier and faster» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, figure → photo (#607) | - |
| A05 | «Balanced Growth» → «Develop every area together, not one by one» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, number 5→4/10, figure → photo (#607) | - |
| A06 | «Spirit» → «Spirit is the core engine of all your development» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, number 6→5/10, figure → photo (#607) | waivers: margins |
| A07 | «Mind» → «Disagreement is often about lenses, not facts» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, number 7→6/10, figure → photo (#607) | - |
| A08 | «Emotions» → «Numb the pain and you numb the joy» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✓ · 6 ✓ · 9 later | title, eyebrow, caption, number 8→7/10, figure → photo (#607) | - |
| B02 | «Life energy is received, not only generated» | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3 ✓ · 6 · 9 later | number 2→8/10 | waivers: words |
| B03 | «You are a river, not a battery» | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3 ✓ · 6 · 9 later | number 3→9/10 | waivers: words |
| B01 | «Excitement is the compass of your professional path» | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3 ✓ · 6 ✓ · 9 ✓ (etalon family) | number 1→10/10 | number 10 / 10: the PNG differs from the frozen etalon in the footer only; waivers: words, margins |
| integrated-marketing-01 | «Integrated Marketing» | ✗ | n/a | n/a | ✗ | n/a | n/a | n/a | none | L1: Sasha's hand drawing, shown as is; title is the topic, never restyled (as-is); L2: as-is picture has no eyebrow; L5: as-is, caption is a list (kept) |
| primitives-01 | «Two Humans» → «Every business, even deep tech, is a relationship between people» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | - |
| primitives-02 | «Process, Change, Exchange» → «The receiver restores the balance: money, and not only money» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | L4: 1 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| primitives-03 | «The DNA of a Business» → «Every business that holds has all six cells» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: fit, margins, min-font, words |
| primitives-04 | «Uniqueness and Myth» → «Myth polarizes people and makes reality more coherent around it» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | L4: 1 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| primitives-05 | «Tribe and Transition» → «The myth calls people who are walking through a transition» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: margins, words |
| primitives-06 | «Promise Becomes Tagline» → «The promise takes others where the founder walked further» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-07 | «One Signal, Many Formats» → «Deck, demo and pitch are the same signal in different clothes» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-08 | «Human Signal First» → «Without a human signal, AI gives low-signal output» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-09 | «Primitive or Noise» → «Skip the primitive and you start solving with your head» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-10 | «Two Signals» → «Co-founders are two signals that amplify or collide» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-11 | «Business and Product» → «Each founder has a unique business; together they build one product» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-12 | «One Product, One Button» → «A business starts with one product, and a product is one change» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-13 | «Start With Who» → «A result can't be invented in a vacuum» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| primitives-14 | «Two Dead Ends» → «Manipulate or grind, both skip the primitive» | ✓ | ✓ | ✓ | ✗ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow | L5: caption says what, not how or why (kept; no other sentence on the card); waivers: words |
| primitives-15 | «Equity VC Is a Casino» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | eyebrow | L4: 1 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| primitives-16 | «The Interchangeable Founder» → «The equity game sees the founder as replaceable» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | L4: 2 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| primitives-17 | «Sell What They Want» | ✗ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | eyebrow | L1: imperative, not a state after a shift; no claim in its own words (the quote «The want is the door. The need is the room.» is on the card already); L4: 2 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| primitives-18 | «Ready to Receive» → «Every tradition that asked this found the same four things» | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: min-font, words |
| primitives-19 | «Find the Primitive» | ✗ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | eyebrow | L1: imperative plan title, kept; the card's words hold no claim; L4: 1 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| ideal-client-01 | «Your Ideal Client Is You» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | - |
| ideal-client-02 | «Similar, and Different» → «Two corners make them like you, one corner makes them want to buy» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, caption | waivers: words |
| ideal-client-03 | «Three Kinds of Marketing» → «Marketing speaks to identity, myth and threshold» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title | waivers: margins, words |
| ideal-client-04 | «Take Them to the Next Village» → «You are the ferryman to the next village» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, caption | waivers: margins |
| ideal-client-05 | «The Delta Is the Product» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | - |
| ideal-client-06 | «The Product Ladder» → «Cut the path you walked into pieces that make sense» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | L4: 3 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| ideal-client-07 | «Your Method Already Exists» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | - |
| ideal-client-08 | «The Key Is Inside» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | L4: 1 figure sub-label(s) are sentences (kept: figures unchanged) |
| ideal-client-09 | «One Path» → «Your business grows as you grow» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, caption | - |
| III.01 | «Three Readinesses Multiply» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | - |
| III.02 | «Which Program to Offer» → «Where the person is on their hero's journey picks the program» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, caption | waivers: margins, words |
| VI.01 | «Their Own 0–10 Scale» → «The client rates each of their goals on their own 0–10 scale» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, caption | waivers: words |
| VI.02 | «Compared to What You Expected» → «Each goal is compared to what you expected» | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | 3 ✗ · 6 · 9 later | title | L5: spec caption is the lead-in to the question drawn in the figure (kept); L7 added: Adapted from goal attainment scaling (BOOK.md note); waivers: words, margins |
| VI.03 | «Seen Change Gets Paid Fairly» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | - |
| fmf-01 | «Gamified Professional Success» → «Success comes from doing what you love» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: margins |
| fmf-02 | «The Session Arc» → «A session makes an offer at the start and another at the end» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow | waivers: words |
| fmf-03 | «Six Traps (1/2)» → «Each trap has its exit» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | L4: 3 figure sub-label(s) are sentences (kept: figures unchanged); waivers: words |
| fmf-04 | «Six Traps (2/2)» → «Laser focus ends spiritual fog, hustle and grind» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow | waivers: words |
| fmf-05 | «Three Mirrors» → «The founder is a reflection of their business» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | - |
| fmf-06 | «The Mirror Principle» → «Income grows exactly as much as you grow» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: margins |
| fmf-07 | «Inner Growth Is the Highest Leverage» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | eyebrow | - |
| fmf-08 | «The Seven Artifacts» → «Change the uniqueness, and everything downstream changes automatically» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | - |
| fmf-09 | «Founder Academy Dials» → «Each of the founder's five dials has its own measure» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | - |
| fmf-10 | «Radical Simplification of Business» → «A business is you, a product, a change» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | - |
| fmf-11 | «The Door Is Your Uniqueness» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | eyebrow | - |
| fmf-12 | «The Key Is Its Articulation» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | eyebrow | - |
| fmf-13 | «The Waterfall» → «The rest trickles down from these understandings» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| fmf-14 | «Conscious Entrepreneurship» → «Identity is self-discovery. Myth is the unique shadow. Threshold is ripeness.» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| fmf-15 | «Clarity, Strategy, Action» → «Strategy is the riverbanks that focus the lens» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | waivers: words |
| fmf-16 | «The Living Venture Flywheel» → «The next move feels simple and alive» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | - |
| fmf-17 | «Metaphysical Basis: Elements and Centres» | ✗ | ✗ | ✓ | ✗ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | L1: topic title; the card's words (Thesis, antithesis, synthesis) hold no claim; L2: eyebrow is the series; the topic can only move there once the title becomes a claim; L5: «Thesis, antithesis, synthesis» names, does not explain |
| fmf-18 | «The Eight Phases» | ✗ | ✗ | ✓ | ✗ | n/a | ✓ | 3 ✗ · 6 · 9 later | none | L1: topic title; the only sentence is a description of Camelot, not a shift; L2: same as fmf-17; L5: caption describes Camelot; it does not explain the phases |
| fmf-19 | «Invitation Architecture» → «AI needs your whole business in context» | ✓ | ✓ | ~ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, eyebrow, caption | L4: 1 figure sub-label(s) are sentences (kept: figures unchanged) |
| VII.01 | «One Transformation, Three Forms» → «Each shift exists as a product, a game step and a software module» | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | 3 ✗ · 6 · 9 later | title, caption | waivers: words |
| noosphere-1 | «Every Cell Has a Neighbor» | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3 ✗ · 6 · 9 later | none | - |
| noosphere-2 | «The Founder, Replaced» | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3 ✗ · 6 · 9 later | caption | L7 added: After Wasserman, Harvard (was only in the caption); waivers: words |
| noosphere-3 | «Most Venture Funds Lose to an Index Fund» | ✓ | ✓ | ~ | ✗ | ✓ | ✓ | 3 ✗ · 6 · 9 later | none | L4: 3 figure sub-label(s) are sentences (kept: figures unchanged); L5: caption slot is empty; the card draws the Kauffman line itself (kept); L7 added: Kauffman Foundation, 2012 (was only on the card body) |

## Titles that changed (46)
| id | before | after |
|---|---|---|
| A01 | Activate Your Dormant Potential | Growth is waking what is already inside you |
| A02 | Dormant Potential | Growth is not building from scratch |
| A03 | Growth Acceleration Cycle | Each turn makes the next one easier and faster |
| A05 | Balanced Growth | Develop every area together, not one by one |
| A06 | Spirit | Spirit is the core engine of all your development |
| A07 | Mind | Disagreement is often about lenses, not facts |
| A08 | Emotions | Numb the pain and you numb the joy |
| primitives-01 | Two Humans | Every business, even deep tech, is a relationship between people |
| primitives-02 | Process, Change, Exchange | The receiver restores the balance: money, and not only money |
| primitives-03 | The DNA of a Business | Every business that holds has all six cells |
| primitives-04 | Uniqueness and Myth | Myth polarizes people and makes reality more coherent around it |
| primitives-05 | Tribe and Transition | The myth calls people who are walking through a transition |
| primitives-06 | Promise Becomes Tagline | The promise takes others where the founder walked further |
| primitives-07 | One Signal, Many Formats | Deck, demo and pitch are the same signal in different clothes |
| primitives-08 | Human Signal First | Without a human signal, AI gives low-signal output |
| primitives-09 | Primitive or Noise | Skip the primitive and you start solving with your head |
| primitives-10 | Two Signals | Co-founders are two signals that amplify or collide |
| primitives-11 | Business and Product | Each founder has a unique business; together they build one product |
| primitives-12 | One Product, One Button | A business starts with one product, and a product is one change |
| primitives-13 | Start With Who | A result can't be invented in a vacuum |
| primitives-14 | Two Dead Ends | Manipulate or grind, both skip the primitive |
| primitives-16 | The Interchangeable Founder | The equity game sees the founder as replaceable |
| primitives-18 | Ready to Receive | Every tradition that asked this found the same four things |
| ideal-client-02 | Similar, and Different | Two corners make them like you, one corner makes them want to buy |
| ideal-client-03 | Three Kinds of Marketing | Marketing speaks to identity, myth and threshold |
| ideal-client-04 | Take Them to the Next Village | You are the ferryman to the next village |
| ideal-client-06 | The Product Ladder | Cut the path you walked into pieces that make sense |
| ideal-client-09 | One Path | Your business grows as you grow |
| III.02 | Which Program to Offer | Where the person is on their hero's journey picks the program |
| VI.01 | Their Own 0–10 Scale | The client rates each of their goals on their own 0–10 scale |
| VI.02 | Compared to What You Expected | Each goal is compared to what you expected |
| fmf-01 | Gamified Professional Success | Success comes from doing what you love |
| fmf-02 | The Session Arc | A session makes an offer at the start and another at the end |
| fmf-03 | Six Traps (1/2) | Each trap has its exit |
| fmf-04 | Six Traps (2/2) | Laser focus ends spiritual fog, hustle and grind |
| fmf-05 | Three Mirrors | The founder is a reflection of their business |
| fmf-06 | The Mirror Principle | Income grows exactly as much as you grow |
| fmf-08 | The Seven Artifacts | Change the uniqueness, and everything downstream changes automatically |
| fmf-09 | Founder Academy Dials | Each of the founder's five dials has its own measure |
| fmf-10 | Radical Simplification of Business | A business is you, a product, a change |
| fmf-13 | The Waterfall | The rest trickles down from these understandings |
| fmf-14 | Conscious Entrepreneurship | Identity is self-discovery. Myth is the unique shadow. Threshold is ripeness. |
| fmf-15 | Clarity, Strategy, Action | Strategy is the riverbanks that focus the lens |
| fmf-16 | The Living Venture Flywheel | The next move feels simple and alive |
| fmf-19 | Invitation Architecture | AI needs your whole business in context |
| VII.01 | One Transformation, Three Forms | Each shift exists as a product, a game step and a software module |

## Not in the Book (ADP, by Sasha's issue text)
- **A04** *The Five Paths of Growth* merges into **A01** (same picture: five paths around a centre); its caption lines live in A01's. Its spec is left as is.
- **A09** *Body* is covered by B02 and B03; **A10** *Uniqueness* by B01. Specs left as is, unlisted.
- The `adp-main` placeholder stays last in chapter 1.

## Left for the photo wave
- **L3 and L6 on every card except A01 to A03, A05 to A08 (photo wave 2, #607) and B01 to B03:** figures are drawn geometry (rule 9 asks for a full-colour natural form with the idea's structure countable on it) and most do not seat the reader in the picture. The roast of the A-series ([roast-adp-a-series-v1.md](./roast-adp-a-series-v1.md)) lists the same gaps for A01 to A08.
- **L1 on five cards** (primitives-17, primitives-19, fmf-17, fmf-18, integrated-marketing-01): the card's own words hold no claim to promote. Sasha's decision whether to keep the title, or to give a claim.
- **L4 sentence sub-labels** and the **L5** cases named in the table.
- **Word and margin waivers:** each carries a reason line in its spec (`waive:`), as in B01. Titles that became claims add words to the card's prose; the old per-card `max_words` allowance stays.

---
Template: infographic v2.2 · Version: audit v1 · Shift check: the title names the shift
Template change: none
