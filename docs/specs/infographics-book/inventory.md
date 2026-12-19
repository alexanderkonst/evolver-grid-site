# Book of Infographics: inventory

Snapshot of 2026-12-19 for issue #727, read from `docs/assets/infographics/book/book.yaml` and the `*.card.yaml` specs in `book/*/`. Generated once by reading those files; the live source of truth stays `book.yaml` (order, chapters, status) and each card's spec (title, caption). The reader's counts come from `src/data/infographicBook.ts`, which `kit/book_build.py` generates from the same manifest.

**148 cards are in the Book** (`book.yaml` also lists the placeholder `adp-main`, «to make», with no spec). **22 more cards are built but not in the Book** (section 3). **42 language variants** exist beside the English cards: 36 on the Book's cards (35 Russian, 1 Spanish) and 6 Russian on Four E cards outside the Book (section 2). The image of every card is a PNG next to its spec in `docs/assets/infographics/book/<folder>/`; the reader serves the English PNGs of the Book's 148 cards from `public/infographics/book/` (variants are not served yet).

## 1. Cards in the Book, in reading order

Columns: reading position · id · title · language versions (en is the card; others are variants, ✓ spec and PNG) · image (under `book/`) · chapter · status as in `book.yaml`.

| # | id | title | languages | image | chapter | status |
|---|---|---|---|---|---|---|
| 1 | A01 | Growth is waking what is already inside you | en | `adp/A01.png` | 1 Activate Your Dormant Potential | draft v4 |
| 2 | A02 | Growth is not building from scratch | en | `adp/A02.png` | 1 Activate Your Dormant Potential | draft v4 |
| 3 | A03 | Each turn makes the next one easier and faster | en | `adp/A03.png` | 1 Activate Your Dormant Potential | draft v4 |
| 4 | A05 | Develop every area together, not one by one | en | `adp/A05.png` | 1 Activate Your Dormant Potential | draft v4 |
| 5 | A06 | Spirit is the core engine of all your development | en | `adp/A06.png` | 1 Activate Your Dormant Potential | draft v4 |
| 6 | A07 | Disagreement is often about lenses, not facts | en | `adp/A07.png` | 1 Activate Your Dormant Potential | draft v4 |
| 7 | A08 | Numb the pain and you numb the joy | en | `adp/A08.png` | 1 Activate Your Dormant Potential | draft v4 |
| 8 | B02 | Life energy is received, not only generated | en | `adp/B02.png` | 1 Activate Your Dormant Potential | approved v3 |
| 9 | B03 | You are a river, not a battery | en | `adp/B03.png` | 1 Activate Your Dormant Potential | approved v1 |
| 10 | B01 | Excitement is the compass of your professional path | en, es, ru | `adp/B01.png` | 1 Activate Your Dormant Potential | approved v3.5 |
| 11 | S01 | You're not lost. You're unnamed. | en | `see-yourself/S01.png` | 2.1 Uniqueness (top talent) | draft v1 |
| 12 | uniqueness-outgrown | An old name stops fitting because you've grown | en | `see-yourself/uniqueness-outgrown.png` | 2.1 Uniqueness (top talent) | approved v1 |
| 13 | S02 | Your genius points toward a mission | en | `see-yourself/S02.png` | 2.2 Mission | draft v1 |
| 14 | S03 | Map everything you can build with | en | `see-yourself/S03.png` | 2.3 Resources | draft v1 |
| 15 | S04 | Life doesn't fail all at once. It fails one area at a time, quietly. | en | `see-yourself/S04.png` | 2.4 Quality of life | draft v1 |
| 16 | integrated-marketing-01 | Marketing is one signal, not many channels | en | `integrated-marketing/integrated-marketing-01.png` | 3.1 Business from first principles | approved v1 |
| 17 | primitives-01 | Every business, even deep tech, is a relationship between people | en | `first-principles/primitives-01.png` | 3.1 Business from first principles | draft v4 |
| 18 | primitives-02 | The receiver restores the balance: money, and not only money | en | `first-principles/primitives-02.png` | 3.1 Business from first principles | draft v4 |
| 19 | primitives-03 | Every business that holds has all six cells | en, ru | `first-principles/primitives-03.png` | 3.1 Business from first principles | draft v4 |
| 20 | primitives-04 | Myth polarizes people and makes reality more coherent around it | en, ru | `first-principles/primitives-04.png` | 3.1 Business from first principles | draft v4 |
| 21 | primitives-05 | The myth calls people who are walking through a transition | en, ru | `first-principles/primitives-05.png` | 3.1 Business from first principles | draft v4 |
| 22 | primitives-06 | The promise takes others where the founder walked further | en | `first-principles/primitives-06.png` | 3.1 Business from first principles | draft v4 |
| 23 | primitives-07 | Deck, demo and pitch are the same signal in different clothes | en | `first-principles/primitives-07.png` | 3.1 Business from first principles | draft v4 |
| 24 | primitives-08 | Without a human signal, AI gives low-signal output | en | `first-principles/primitives-08.png` | 3.1 Business from first principles | draft v4 |
| 25 | primitives-09 | Skip the primitive and you start solving with your head | en | `first-principles/primitives-09.png` | 3.1 Business from first principles | draft v4 |
| 26 | primitives-10 | Co-founders are two signals that amplify or collide | en | `first-principles/primitives-10.png` | 3.1 Business from first principles | draft v4 |
| 27 | primitives-11 | Each founder has a unique business; together they build one product | en | `first-principles/primitives-11.png` | 3.1 Business from first principles | draft v4 |
| 28 | primitives-12 | A business starts with one product, and a product is one change | en | `first-principles/primitives-12.png` | 3.1 Business from first principles | draft v4 |
| 29 | primitives-13 | A result can't be invented in a vacuum | en | `first-principles/primitives-13.png` | 3.1 Business from first principles | draft v4 |
| 30 | primitives-14 | Manipulate or grind, both skip the primitive | en | `first-principles/primitives-14.png` | 3.1 Business from first principles | draft v4 |
| 31 | primitives-15 | Equity VC Is a Casino | en | `first-principles/primitives-15.png` | 3.1 Business from first principles | draft v4 |
| 32 | primitives-16 | The equity game sees the founder as replaceable | en | `first-principles/primitives-16.png` | 3.1 Business from first principles | draft v4 |
| 33 | primitives-17 | Sell What They Want | en | `first-principles/primitives-17.png` | 3.1 Business from first principles | draft v4 |
| 34 | primitives-18 | Every tradition that asked this found the same four things | en | `first-principles/primitives-18.png` | 3.1 Business from first principles | draft v4 |
| 35 | primitives-19 | Find the primitive and the solution finds you | en | `first-principles/primitives-19.png` | 3.1 Business from first principles | draft v4 |
| 36 | find-clients | To find clients, find yourself | en | `ideal-client/find-clients.png` | 3.2 Choosing your client | approved v1 |
| 37 | ideal-client-01 | Your Ideal Client Is You | en, ru | `ideal-client/ideal-client-01.png` | 3.2 Choosing your client | draft v1 |
| 38 | ideal-client-02 | Two corners make them like you, one corner makes them want to buy | en, ru | `ideal-client/ideal-client-02.png` | 3.2 Choosing your client | draft v1 |
| 39 | ideal-client-03 | Marketing speaks to identity, myth and threshold | en | `ideal-client/ideal-client-03.png` | 3.2 Choosing your client | draft v1 |
| 40 | ideal-client-04 | You are the ferryman to the next village | en | `ideal-client/ideal-client-04.png` | 3.2 Choosing your client | draft v1 |
| 41 | ideal-client-05 | The Delta Is the Product | en | `ideal-client/ideal-client-05.png` | 3.2 Choosing your client | draft v1 |
| 42 | ideal-client-06 | Cut the path you walked into pieces that make sense | en | `ideal-client/ideal-client-06.png` | 3.2 Choosing your client | draft v1 |
| 43 | ideal-client-07 | Your Method Already Exists | en | `ideal-client/ideal-client-07.png` | 3.2 Choosing your client | draft v1 |
| 44 | ideal-client-08 | The Key Is Inside | en | `ideal-client/ideal-client-08.png` | 3.2 Choosing your client | draft v1 |
| 45 | ideal-client-09 | Your business grows as you grow | en | `ideal-client/ideal-client-09.png` | 3.2 Choosing your client | draft v1 |
| 46 | clients-friends | Your most aligned clients may be friends you never charged | en | `ideal-client/clients-friends.png` | 3.2 Choosing your client | draft v1 |
| 47 | III.01 | Three Readinesses Multiply | en | `laws/III.01.png` | 3.2 Choosing your client | draft v6 |
| 48 | III.02 | Where the person is on their hero's journey picks the program | en | `laws/III.02.png` | 3.2 Choosing your client | draft v6 |
| 49 | their-language | The client sees less. Out of love, speak their language | en | `results/their-language.png` | 3.3 Results and fair exchange | approved v1 |
| 50 | their-words | You sell results when every step speaks the client's words | en | `results/their-words.png` | 3.3 Results and fair exchange | approved v1 |
| 51 | their-shift | Measure the shift, not the person | en | `results/their-shift.png` | 3.3 Results and fair exchange | draft v1 |
| 52 | VI.01 | The client rates each of their goals on their own 0–10 scale | en | `laws/VI.01.png` | 3.3 Results and fair exchange | draft v6 |
| 53 | VI.02 | Each goal is compared to what you expected | en | `laws/VI.02.png` | 3.3 Results and fair exchange | draft v6 |
| 54 | VI.03 | Seen Change Gets Paid Fairly | en | `laws/VI.03.png` | 3.3 Results and fair exchange | draft v6 |
| 55 | T01 | The highest-paid offer is the change in your customer | en | `economy/T01.png` | 3.3 Results and fair exchange | approved v1 |
| 56 | fmf-01 | Success comes from doing what you love | en | `fmf/fmf-01.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 57 | fmf-02 | A session makes an offer at the start and another at the end | en | `fmf/fmf-02.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 58 | fmf-03 | Each trap has its exit | en | `fmf/fmf-03.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 59 | fmf-04 | Laser focus ends spiritual fog, hustle and grind | en, ru | `fmf/fmf-04.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 60 | fmf-05 | The founder is a reflection of their business | en | `fmf/fmf-05.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 61 | fmf-06 | Income grows exactly as much as you grow | en | `fmf/fmf-06.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 62 | fmf-07 | Inner Growth Is the Highest Leverage | en | `fmf/fmf-07.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 63 | fmf-08 | Change the uniqueness, and everything downstream changes automatically | en | `fmf/fmf-08.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 64 | fmf-09 | Each of the founder's five dials has its own measure | en | `fmf/fmf-09.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 65 | fmf-10 | A business is you, a product, a change | en | `fmf/fmf-10.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 66 | fmf-11 | The Door Is Your Uniqueness | en | `fmf/fmf-11.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 67 | fmf-12 | The Key Is Its Articulation | en | `fmf/fmf-12.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 68 | fmf-13 | The rest trickles down from these understandings | en | `fmf/fmf-13.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 69 | fmf-14 | Identity is self-discovery. Myth is the unique shadow. Threshold is ripeness. | en | `fmf/fmf-14.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 70 | fmf-15 | Strategy is the riverbanks that focus the lens | en | `fmf/fmf-15.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 71 | fmf-16 | The next move feels simple and alive | en | `fmf/fmf-16.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 72 | fmf-17 | A business stands on the same elements as a body | en | `fmf/fmf-17.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 73 | fmf-18 | Every business moves through eight phases | en | `fmf/fmf-18.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 74 | fmf-19 | AI needs your whole business in context | en | `fmf/fmf-19.png` | 3.4 Founder-Market Fit Discovery | draft v1 |
| 75 | X01 | Three sentences lead from your name to your first sales | en, ru | `excalibur/X01.png` | 3.5 From Excalibur to Build | draft v1 |
| 76 | X02 | The stone that holds your sword is the feeling you're not ready | en, ru | `excalibur/X02.png` | 3.5 From Excalibur to Build | draft v1 |
| 77 | X03 | Your myth grows between your master lie and your master belief | en, ru | `excalibur/X03.png` | 3.5 From Excalibur to Build | draft v1 |
| 78 | X04 | A good tagline comes back in their own words | en, ru | `excalibur/X04.png` | 3.5 From Excalibur to Build | draft v1 |
| 79 | X05 | Describe your client clearly, and they come from both sides | en | `excalibur/X05.png` | 3.5 From Excalibur to Build | draft v1 |
| 80 | X06 | Serve people a few stages behind, not beginners and not peers | en, ru | `excalibur/X06.png` | 3.5 From Excalibur to Build | draft v1 |
| 81 | X07 | You don't need to be fully healed to guide the next step | en | `excalibur/X07.png` | 3.5 From Excalibur to Build | draft v1 |
| 82 | X08 | To rise, cut the sandbags | en | `excalibur/X08.png` | 3.5 From Excalibur to Build | draft v1 |
| 83 | X09 | Sell the shift, not the hours | en | `excalibur/X09.png` | 3.5 From Excalibur to Build | draft v1 |
| 84 | X10 | Your landing page is alive: one sentence changes it | en | `excalibur/X10.png` | 3.5 From Excalibur to Build | draft v1 |
| 85 | X11 | The build ends in first sales you can repeat | en | `excalibur/X11.png` | 3.5 From Excalibur to Build | draft v1 |
| 86 | X12 | Clear edges keep the work deep and life rested | en | `excalibur/X12.png` | 3.5 From Excalibur to Build | draft v1 |
| 87 | unique-style | Style is born from uniqueness | en | `excalibur/unique-style.png` | 3.5 From Excalibur to Build | draft v1 |
| 88 | P01 | You live across a few stages, not on one step | en, ru | `path/P01.png` | 3.6 After the sword: walking the path | draft v1 |
| 89 | P02 | Waiting has a price; naming it is an act of love | en, ru | `path/P02.png` | 3.6 After the sword: walking the path | draft v1 |
| 90 | P03 | A business needs a product, marketing and distribution, all three | en, ru | `path/P03.png` | 3.6 After the sword: walking the path | draft v1 |
| 91 | P04 | Pulling the sword means stepping onto your path | en, ru | `path/P04.png` | 3.6 After the sword: walking the path | draft v1 |
| 92 | P09 | Take the next step from the flow, not the head | en, ru | `path/P09.png` | 3.6 After the sword: walking the path | approved v1 |
| 93 | P10 | The monster is a shadow; the step in front of you is small | en, ru | `path/P10.png` | 3.6 After the sword: walking the path | approved v1 |
| 94 | P11 | Doing something for the first time is growth itself | en, ru | `path/P11.png` | 3.6 After the sword: walking the path | approved v1 |
| 95 | P08 | Tend today's business while you build the next | en | `path/P08.png` | 3.6 After the sword: walking the path | approved v1 |
| 96 | P05 | A wall of resistance hides an easy way around it | en, ru | `path/P05.png` | 3.6 After the sword: walking the path | draft v1 |
| 97 | P06 | Give people what they can take in, not everything you have | en, ru | `path/P06.png` | 3.6 After the sword: walking the path | draft v1 |
| 98 | P07 | Read what AI gave back, and the next insight ripens | en, ru | `path/P07.png` | 3.6 After the sword: walking the path | draft v1 |
| 99 | D01 | In a container, the direct route only looks slow | en | `doors/D01.png` | 3.7 One Business, Many Doors | draft v1 |
| 100 | D02 | A download becomes a product when you can hold it | en | `doors/D02.png` | 3.7 One Business, Many Doors | draft v1 |
| 101 | D03 | Your value ladder is a cone of products | en | `doors/D03.png` | 3.7 One Business, Many Doors | draft v1 |
| 102 | D04 | Many entry doors, one business | en | `doors/D04.png` | 3.7 One Business, Many Doors | draft v1 |
| 103 | D05 | Contradictions fall away as you see your business | en | `doors/D05.png` | 3.7 One Business, Many Doors | draft v1 |
| 104 | D06 | Close the faucet only to kindergarten and peers | en | `doors/D06.png` | 3.7 One Business, Many Doors | draft v1 |
| 105 | D07 | Life initiates them; you guide the crossing | en, ru | `doors/D07.png` | 3.7 One Business, Many Doors | draft v1 |
| 106 | D08 | Finishing the foundation stops the energy leak | en | `doors/D08.png` | 3.7 One Business, Many Doors | draft v1 |
| 107 | D09 | You already have the content; structure is the launch | en | `doors/D09.png` | 3.7 One Business, Many Doors | draft v1 |
| 108 | clients-two-ways | Your uniqueness works both ways | en, ru | `ideal-client/clients-two-ways.png` | 3.8 Antenna and Laser | approved v2 |
| 109 | clients-square | Four ways bring your people to you | en, ru | `ideal-client/clients-square.png` | 3.8 Antenna and Laser | approved v2 |
| 110 | clients-antenna | When you see yourself clearly, life sees too | en | `ideal-client/clients-antenna.png` | 3.8 Antenna and Laser | approved v2 |
| 111 | clients-shelf | Keep your essence, change the shelf for each listener | en | `ideal-client/clients-shelf.png` | 3.8 Antenna and Laser | approved v2 |
| 112 | clients-real-estate | Your profiles are real estate that pulls | en, ru | `ideal-client/clients-real-estate.png` | 3.8 Antenna and Laser | approved v2 |
| 113 | clients-warm | Write to the one who comes to mind | en, ru | `ideal-client/clients-warm.png` | 3.8 Antenna and Laser | approved v2 |
| 114 | clients-laser | Your “ideal client laser” points at online profiles that look most similar to your ideal clients | en, ru | `ideal-client/clients-laser.png` | 3.8 Antenna and Laser | approved v2 |
| 115 | clients-sequence | One way, done fully, is enough to start | en | `ideal-client/clients-sequence.png` | 3.8 Antenna and Laser | approved v2 |
| 116 | collective-01 | Together, unique businesses need no investment | en, ru | `collective/collective-01.png` | 3.8 Antenna and Laser | draft v1 |
| 117 | R01 | Everyone climbs uniqueness one step at a time | en | `containers/R01.png` | 3.9 Requests and closes | approved v2 |
| 118 | R02 | Say yes only to requests that match your strength | en | `containers/R02.png` | 3.9 Requests and closes | approved v2 |
| 119 | R03 | No clear request, no session | en | `containers/R03.png` | 3.9 Requests and closes | approved v2 |
| 120 | R05 | Mirror their request back until they rate it ten | en | `containers/R05.png` | 3.9 Requests and closes | approved v1 |
| 121 | R07 | Name the cost of waiting, and they see a choice | en | `containers/R07.png` | 3.9 Requests and closes | approved v1 |
| 122 | R06 | Compact your work into a method; stop carrying clients | en | `containers/R06.png` | 3.9 Requests and closes | approved v1 |
| 123 | R04 | End every program with the change named and measured | en | `containers/R04.png` | 3.9 Requests and closes | approved v2 |
| 124 | C01 | Inner experience and science are not rivals | en | `cms/C01.png` | 4.1 Consciousness Meets Science | draft v1 |
| 125 | C02 | Recognize your boundless moments, and know you're not strange | en | `cms/C02.png` | 4.1 Consciousness Meets Science | draft v1 |
| 126 | C03 | Different doors lead into the same house | en | `cms/C03.png` | 4.1 Consciousness Meets Science | draft v1 |
| 127 | C04 | The part reflects the whole | en | `cms/C04.png` | 4.1 Consciousness Meets Science | draft v1 |
| 128 | C05 | The mystic's role is returning, and it is yours | en | `cms/C05.png` | 4.1 Consciousness Meets Science | draft v1 |
| 129 | G01 | Hold all twelve at once | en | `grow/G01.png` | 4.2 Next Grow courses | draft v1 |
| 130 | G02 | At twenty-seven, seeing becomes an act | en | `grow/G02.png` | 4.2 Next Grow courses | draft v1 |
| 131 | G03 | Reading is the activation. The act is the landing. | en | `grow/G03.png` | 4.2 Next Grow courses | draft v1 |
| 132 | G04 | Some days you can't push, and it isn't a flaw | en | `grow/G04.png` | 4.2 Next Grow courses | draft v1 |
| 133 | G05 | Your real new year is the day you were born | en | `grow/G05.png` | 4.2 Next Grow courses | draft v1 |
| 134 | G06 | Every month is a small year | en | `grow/G06.png` | 4.2 Next Grow courses | draft v1 |
| 135 | G07 | Your weekdays are named after the sky | en | `grow/G07.png` | 4.2 Next Grow courses | draft v1 |
| 136 | G08 | Mornings create, afternoons polish | en | `grow/G08.png` | 4.2 Next Grow courses | draft v1 |
| 137 | I01 | What you truly see in yourself can't be unseen | en, ru | `integration/I01.png` | 4.3 Integration and balance | draft v1 |
| 138 | I02 | Flow and structure are being and doing; balance both | en, ru | `integration/I02.png` | 4.3 Integration and balance | draft v1 |
| 139 | spectrum | Freedom is a spectrum, not a switch | en | `integration/spectrum.png` | 4.3 Integration and balance | draft v1 |
| 140 | old-os | Old beliefs run like an outdated system | en | `integration/old-os.png` | 4.3 Integration and balance | draft v1 |
| 141 | I03 | Ride today's spark; the morning glow comes by itself | en, ru | `integration/I03.png` | 4.3 Integration and balance | draft v1 |
| 142 | I04 | There is no fully expressed you, only the next step | en, ru | `integration/I04.png` | 4.3 Integration and balance | draft v1 |
| 143 | I05 | Grow roots into everyday life; the crown stays and gets fed | en, ru | `integration/I05.png` | 4.3 Integration and balance | draft v1 |
| 144 | I06 | Understanding you lived, seen again as a picture, lands in the body | en, ru | `integration/I06.png` | 4.3 Integration and balance | draft v1 |
| 145 | VII.01 | Each shift exists as a product, a game step and a software module | en | `laws/VII.01.png` | 5 Closing: the system behind it | draft v6 |
| 146 | noosphere-1 | Every Cell Has a Neighbor | en | `noosphere/noosphere-1.png` | 5 Closing: the system behind it | draft v4 |
| 147 | noosphere-2 | VC equity treats the founder as replaceable | en | `noosphere/noosphere-2.png` | 5 Closing: the system behind it | draft v4 |
| 148 | noosphere-3 | Most Venture Funds Lose to an Index Fund | en | `noosphere/noosphere-3.png` | 5 Closing: the system behind it | draft v4 |

### Counts

| part | title | chapters | cards |
|---|---|---|---|
| 1 | Activate Your Dormant Potential | 1 | 10 |
| 2 | See yourself | 4 | 5 |
| 3 | Branch A, default: Unique Business | 9 | 108 |
| 4 | Branch B: Grow | 3 | 21 |
| 5 | Closing: the system behind it | 1 | 4 |
| | **total** | 18 | **148** |

| chapter | title | cards |
|---|---|---|
| 1 | Activate Your Dormant Potential | 10 |
| 2.1 | Uniqueness (top talent) | 2 |
| 2.2 | Mission | 1 |
| 2.3 | Resources | 1 |
| 2.4 | Quality of life | 1 |
| 3.1 | Business from first principles | 20 |
| 3.2 | Choosing your client | 13 |
| 3.3 | Results and fair exchange | 7 |
| 3.4 | Founder-Market Fit Discovery | 19 |
| 3.5 | From Excalibur to Build | 13 |
| 3.6 | After the sword: walking the path | 11 |
| 3.7 | One Business, Many Doors | 9 |
| 3.8 | Antenna and Laser | 9 |
| 3.9 | Requests and closes | 7 |
| 4.1 | Consciousness Meets Science | 5 |
| 4.2 | Next Grow courses | 8 |
| 4.3 | Integration and balance | 8 |
| 5 | Closing: the system behind it | 4 |

## 2. Language versions

Of the Book's 148 cards: English 148, with a Russian variant 35, with a Spanish variant 1. Variants are specs named `<card>.<lang>.card.yaml` with their own PNG; they are language variants of one card, never separate cards (BOOK.md, ADP section).

| id | title (en) | variants |
|---|---|---|
| B01 | Excitement is the compass of your professional path | es, ru |
| primitives-03 | Every business that holds has all six cells | ru |
| primitives-04 | Myth polarizes people and makes reality more coherent around it | ru |
| primitives-05 | The myth calls people who are walking through a transition | ru |
| ideal-client-01 | Your Ideal Client Is You | ru |
| ideal-client-02 | Two corners make them like you, one corner makes them want to buy | ru |
| fmf-04 | Laser focus ends spiritual fog, hustle and grind | ru |
| X01 | Three sentences lead from your name to your first sales | ru |
| X02 | The stone that holds your sword is the feeling you're not ready | ru |
| X03 | Your myth grows between your master lie and your master belief | ru |
| X04 | A good tagline comes back in their own words | ru |
| X06 | Serve people a few stages behind, not beginners and not peers | ru |
| P01 | You live across a few stages, not on one step | ru |
| P02 | Waiting has a price; naming it is an act of love | ru |
| P03 | A business needs a product, marketing and distribution, all three | ru |
| P04 | Pulling the sword means stepping onto your path | ru |
| P09 | Take the next step from the flow, not the head | ru |
| P10 | The monster is a shadow; the step in front of you is small | ru |
| P11 | Doing something for the first time is growth itself | ru |
| P05 | A wall of resistance hides an easy way around it | ru |
| P06 | Give people what they can take in, not everything you have | ru |
| P07 | Read what AI gave back, and the next insight ripens | ru |
| D07 | Life initiates them; you guide the crossing | ru |
| clients-two-ways | Your uniqueness works both ways | ru |
| clients-square | Four ways bring your people to you | ru |
| clients-real-estate | Your profiles are real estate that pulls | ru |
| clients-warm | Write to the one who comes to mind | ru |
| clients-laser | Your “ideal client laser” points at online profiles that look most similar to your ideal clients | ru |
| collective-01 | Together, unique businesses need no investment | ru |
| I01 | What you truly see in yourself can't be unseen | ru |
| I02 | Flow and structure are being and doing; balance both | ru |
| I03 | Ride today's spark; the morning glow comes by itself | ru |
| I04 | There is no fully expressed you, only the next step | ru |
| I05 | Grow roots into everyday life; the crown stays and gets fed | ru |
| I06 | Understanding you lived, seen again as a picture, lands in the body | ru |

## 3. Built but not in the Book (22 cards)

Specs and PNGs exist in `book/`; `book.yaml` does not list them, and the reader does not show them. Each is a decision for Sasha; the recommendation is in `release.md` §7.

| folder | id | title | languages | why it is outside |
|---|---|---|---|---|
| adp | A04 | Growth runs on five paths at once | en | merged into another card (A04 into A01) or covered by B01 to B03 (A09, A10); BOOK.md, ADP section |
| adp | A09 | Your body knows before your mind does | en | merged into another card (A04 into A01) or covered by B01 to B03 (A09, A10); BOOK.md, ADP section |
| adp | A10 | Your uniqueness is the shortest path | en | merged into another card (A04 into A01) or covered by B01 to B03 (A09, A10); BOOK.md, ADP section |
| four-e | E01 | Each turn takes you deeper into yourself | en, ru | draft «until Sasha's yes» (spec header: «The Four E series (book ch.5)») |
| four-e | E02 | The etalon you see leads you into balance | en, ru | draft «until Sasha's yes» (spec header: «The Four E series (book ch.5)») |
| four-e | E03 | Without your etalon, no way back to balance | en, ru | draft «until Sasha's yes» (spec header: «The Four E series (book ch.5)») |
| four-e | E04 | Your etalon of self is your essence | en, ru | draft «until Sasha's yes» (spec header: «The Four E series (book ch.5)») |
| four-e | E05 | Excalibur: you step onto your own original path | en, ru | draft «until Sasha's yes» (spec header: «The Four E series (book ch.5)») |
| four-e | E06 | Your shifts in mastery become etalons others run | en, ru | draft «until Sasha's yes» (spec header: «The Four E series (book ch.5)») |
| nature | D01 | Your day is one turn of the Earth | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | D02 | Energy comes in waves, not a flat line | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | M01 | The Moon Has Four Seasons | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | M02 | The waxing moon is for planting | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | M03 | The waning moon is for harvest and release | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | M04 | The Cycle Starts After You Celebrate | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | N00 | Live by nature's clocks, not against them | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | N01 | Nothing Is Wrong With You | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | O01 | Read Your Now | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | W01 | Seven Lights Named Your Week | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | W02 | Don't Run the Week in One Mode | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | Y01 | Your Year Starts on Your Birthday | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |
| nature | Y02 | Two Years Turn at Once | en | spec header: «Not in book/book.yaml»; the Nature mini-training series |

## 4. Other infographic families in `docs/assets/infographics/` (not Book cards)

| folder | what | images |
|---|---|---|
| `library/` | Library cards (`library/*.card.yaml`) | 10 |
| `apps/` | App icons and share art (6 specs) | 52 |
| `etalon/` | Etalon visuals | 34 |
| `solids/` | Solid-form figures | 13 |
| `pst/` | Phase Shift Technology prints | 2 |
| `speedrun-matching/` | Speed-run matching | 3 |
| `guardian/` | Guardian | 1 |
| `prism/` | Holonic Prism posters (en, ru) | 2 |
| `engine-v4/` | Engine v4 proofs | 2 |
| `assets/` | Shared assets (photos, logos) | 2 |

They are outside the Book's manifest and outside this release. Moving any of them into the Book goes through [book-change.md](../../templates/book-change.md).
