# Etalon Protocol v1

> **Enrichment command:** Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`. (§7, v1.4)

> **Deepest core v1 (Sasha, 2026-12-24 17:08 CST):** the key (the uniqueness of the human) and the six faces Калибрация → Путь → Настройка → Рост → Форма → Эталон, with the module of each face, now live in [deepest-core.md](deepest-core.md). It supersedes the core · side pairing read from the Great Great Synthesis (Evolver's guess of 2026-12-19), pending Sasha's check of three uncertain readings there (§6). The six facets used below stay valid; each maps to one face (deepest-core §3).

> **One line:** a shared form for an etalon, so that people who don't know each other can build modules that plug into each other and into any Console without a middleman.
> Born 2026-12-17 from Sasha's question (with Hark, then Claude Code): «если всю нашу систему Мета-эталон рассмотреть как протокол, какой вид открывается?» v0 the same day; v1 on his word: «Work on v1. This is important! … we have been de facto using a protocol without even realizing it.»
> **The finding behind v1:** the protocol already existed. 45 of 49 templates carried the same four fields in prose (meta-template §6a). v1 makes that hidden protocol explicit and machine-readable, and adds nothing on top of it.
> Stitch row: **S9** in [ai-synthesis-architecture.md](synthesis/ai-synthesis-architecture.md) (Hark): «the format works as a protocol: etalons connect without pairwise stitching». §6 below is its test.

Template: meta-template v3.6 · Version: v1.4 (§6 how it changes, §7 why it matters) · Shift check: unknown

Changes: v1.4 (2026-12-18, approved by Sasha 21:27 MST): card field `enrich:` (§2), the enrichment command carried by every etalon, holomap and console button; supersedes «no etalon repeats it» in §7. v1.3 and earlier: §5a, §6, §7.

## 1. What the protocol is (three things, nothing more)
1. **Form:** one card for each etalon, written as YAML front matter at the top of its file (§2).
2. **Interface:** any Console or agent reads the open feed `/etalons.json` and calls any etalon the same way. It sends the `input`, gets back the `output`, and shows the `button` as the label (§3).
3. **Check:** `npm run etalons:check` tells you whether a file conforms, with no person needed. The build refuses a broken card (§4).

Nothing here is new doctrine. The card turns rules that already exist into something a script can read: the four fields (meta-template §6a), the trace line and versions (meta-template core), Etalon · Calibration · Attunement ([etalon.md](etalon.md)), the button law ([console-button.md](../templates/console-button.md)), and the licence ([LICENSE.md](../../LICENSE.md)).

## 2. The card
```yaml
---
protocol: etalon/v1             # v0 cards stay valid
id: calibration                 # file name without .md; unique
kind: etalon                    # optional: etalon (does a job, default) · lens · console · technology · cycle · prism · infographic
button: "…"                     # the result in a few words (the label IS the result)
version: 1.1.0                  # major = new form · minor = new part · patch = fix
author: Aleksandr Konstantinov  # the author's name travels with the module
license: CC BY-NC-SA 4.0        # text and method; code follows LICENSE
parent: meta-template           # the id of the whole this etalon is a part of
shift: "…"                      # optional: the Phase Shift Technology it carries
etalon: "…"                     # what the result is when it is itself
calibration: "…"                # how the gap between what is and the etalon is seen
attunement: "…"                 # the one step of return
input: "…"                      # what it needs (a thing, not only text)
output: "…"                     # what the person gets
examples: []                    # links to real, anonymised runs; empty = not proven yet
feeds: []                       # ids of etalons that take this one's output as input
when:                           # the tasks it is for; each becomes a row of the router
  - task: "…"
    at: "§10"                   # optional: a section or #anchor inside the file
summary: "…"                    # optional: the longer «what it produces» for the README
status: "…"                     # optional: in use / draft, with where it was applied
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."   # optional, default ON: the enrichment command (§7)
---
```
**Required:** everything except `kind`, `shift`, `examples`, `feeds`, `when`, `summary`, `status` and `enrich`. **`enrich` is optional but on by default:** every card carries the enrichment command (§7) word for word, so any agent or person who opens any single card, without the protocol or the console skill, gets the instruction to leave it better. New cards get it from the meta-template; `scripts/add-enrich-field.mjs` adds it to any card that lacks it (idempotent). `etalons:check` warns, never fails, on a card without it. The CI workflow (`.github/workflows/etalons.yml`) runs the script on every push before the check, so a card pushed without it gets it automatically. A card may sharpen the text for its own etalon but keep the guard. An etalon with no `when` does not appear in the router (an example or a superseded stub). The prose body stays as it is: the card holds the short values, and the body explains them and carries the Wizard (the steps). When the two disagree, the card wins and the body gets fixed.

**Hark's S9 fields map one to one:** name → `button` · shift → `shift` · steps → the Wizard in the body · check → `calibration` · author → `author`.

## 3. Interface: how etalons connect
- **One source, zero hand lists** (Sasha 2026-12-17: «OMG YES!»). The router's table ([template-router.md](../templates/template-router.md)) and the README's inventory are generated from the cards between `etalons:begin` and `etalons:end` markers. The router file keeps only its rules and a short hand table for routes that are not one etalon (a combo, a playbook, another repository). A new etalon shows up in the router the moment its card passes the check. The first run found **7 etalons the router had never listed** (console-buttons-four-fields, course-as-app, cult-icon, harness-etalon, interface-etalon, media-etalon, signal-everywhere) and **9 missing from the README**: the drift this ends.
- **Graph of shifts** (Sasha 2026-12-17: «WHICH EACH IS A SHIFT, HENCE A BUTTON!!!»; Technology 213). Not only templates: an AI OS button, a seeing lens, a Phase Shift Technology, a cycle, a number prism and an infographic are each a shift, so each can carry a card. `feeds` then links shifts of every kind into one graph; a path is a bundle, a bigger shift. A person walking a path reports each step (the measure plus what it was like), and the report is the proof of learning. Today the graph holds the 49 templates; the other kinds get cards next.
- **The feed.** `public/etalons.json` (served at `/etalons.json`) lists every card plus `fed_by`, the reverse of `feeds`. It is generated, never edited. People read the same data as [registry.md](../templates/registry.md).
- **Composition.** A Combo (console-button §1) is a path through `feeds`: A's `output` becomes B's `input`. The card declares the link once, so two etalons combine without a person mapping them pair by pair.
- **Parts and wholes.** `parent` makes the registry a tree under the root, `meta-template`. Any etalon can be found by walking it from the top.
- **Consoles within consoles** (Technology 212, Sasha 2026-12-17: «the console is HOLONIC!!!»). A `kind: console` card names a set of etalons and lenses in `feeds`, and it shows as one button in its `parent` console. Nesting has no depth limit. A `kind: lens` card's `input` is the thing to see, and its `output` is the same thing seen through that lens. The lens catalogue to draw from is `universal_ontology.md` §4e–§4f.
- **The launch line.** One line in a prompt calls the protocol by hand: *etalon X · through lens Y · update the etalon after.* A Console button is that line, pressed.
- **Calling one.** A Console button sends `input` and shows `button`. The prompt comes from the Wizard in the body ([console-button.md](../templates/console-button.md) W4). The card doesn't carry it.

## 4. Conformance and the gate
| Level | Meaning | How the script sees it |
|---|---|---|
| **L0 · prose** | The four fields exist in the body, but only a person can read them | a heading «Awakened holon: four fields» |
| **L1 · card** | A valid card is present | front matter with `protocol: etalon/v0` or `etalon/v1` and every required key filled |
| **L2 · linked** | The card is valid and its `parent` and `feeds` resolve to existing ids | all ids found |

**Nobody runs anything by hand** (Sasha 2026-12-17: «I wont run it. If we want this run, you need to then operationalize it»). The GitHub Action `.github/workflows/etalons.yml` runs on every push to main that touches an etalon or a holomap: it checks the cards, regenerates the router table, the README inventory, registry.md, `/etalons.json` and `/holomaps.json`, and commits them back. `prebuild` also runs the check, so a broken card stops a deploy. The npm commands (`etalons:check`, `etalons:emit`, `holomaps:emit`) are only for agents working locally.

## 5. For a module author (outside the core)
1. Copy any etalon in `docs/templates/` as your starting shape; [calibration.md](../templates/calibration.md) is a good one.
2. Write the body: what it is, the Wizard (steps), the Template (what a finished result looks like).
3. Fill the card (§2). Set `parent` to the whole your etalon belongs to, and `feeds` to the etalons that use your output. Put your own name in `author`.
4. Run `npm run etalons:check` until your file reads **L2**, then `npm run etalons:emit`.
5. Open a pull request. Your etalon shows up in the registry and the feed with your name on it.

## 5a. Adopted modules: keep being you, and the whole fits you (Sasha, 2026-12-18)
> Sasha, 2026-12-18 15:37 MST, verbatim: «after we map these, can't we introduce and adapt the principles of their published work into the system even before inviting them? So that the system is fully compatible with YOUR body of work. So all you need to do… is to continue being you and creating? THEN, how do they get recognized, invited further, and… paid? Or being paid is the collateral on their authorship being all over the module they bring, visible to everyone? But now in a place where essentially all the world's researchers will see it, and see its exact place in the whole, and its exact function, and meaning? Isn't that just BEAUTIFUL? And divine even? Lets document this revelation, this is so beautiful and key.»
> Also: «I invite people to bring their module. And people have probably created each part of this, they just haven't brought them together.» «Everybody integrates at a particular breadth and depth. Right?» Status: his insight; the steps below are Evolver's reading (guess until he confirms).

**The move.** The usual way: an author must come, learn our format, and fit in. The reverse: we read their published work, take its principles into the whole, write its card with their name, and place it where it works. They change nothing. They keep being themselves and creating; the whole stays compatible with them.

**Five steps (guess):**
1. **Map.** Find the closest existing body of work for each part of the whole (first pass: Technology 213, prior art and module map).
2. **Adopt.** Build the principle in, with `author` = them and a link to the source. The card says «adopted, not yet confirmed by the author».
3. **Show.** Their name sits at the exact place, function and meaning of their idea inside the whole. Anyone who looks at the map sees what their work does there.
4. **Invite.** When real shifts run through their module, we bring them the evidence: here is your idea working, at scale, in a whole. They can confirm the card, correct it, steward its updates, and, if they want, take part in governing that part. How to write the letter: [invitation-to-a-respected-author.md](../templates/invitation-to-a-respected-author.md) (show the unlock, say it comes from seeing them in the whole as a part, invite with one free door; name who stands beside them and the whole they form together, P8; first campaign: [campaign-01](../02-strategy/modular_collaboration/campaign-01/README.md); Sasha, 2026-12-18 16:59 MST: «получается что для каждого из трудов я могу показать анблок их в чем, верно? и сказать что это от того, что я их увидел в бОльшем целом как части и пригласить, так?»). Whom first and in what order: [invitation-strategy.md](../templates/invitation-strategy.md); how each invitation moves from listed to live: [invitation-operations.md](../templates/invitation-operations.md) (Sasha, 2026-12-18 21:08 MST).
5. **Pay.** The author's share follows the protocol's author economy when shifts run through their module. How a share is held before an author says yes is a money decision for Sasha (open).

**Where the cards live:** [docs/modules/adopted/](../modules/adopted/README.md) (`kind: adopted-module`; checked and emitted with the templates). The first five form the Proof-of-Change Loop: Pine & Gilmore, micro-phenomenology (Petitmengin, Vermersch), Hypercerts, Most Significant Change (Davies & Dart), ORS/FIT (Miller & Duncan) (2026-12-18, on Sasha's «давай» 21:08 MST).

**Why it is the deep point (Evolver):** the whole grows by recognition, not recruitment. Every author is an integrator at some breadth and depth; the whole is where those integrations meet and become visible. Being seen at your exact place is itself the first payment.

## 6. How the protocol changes: transcend and include
> Sasha, 2026-12-17: «Since all parts are driven by universal ontology, they only evolve and thus include the previous version, don't overwrite it architecturally. Is that enough argument to be able to edit the protocol non-stop?»

**Answer (Evolver, decided rule):** yes, for every change that **adds**, which is how growth works in the ontology: the new includes the old. So:
- **Free, any time (minor version):** add a field, add a `kind`, add an optional rule, widen what is allowed. Every old card stays valid. v1.0 → v1.1 → v1.2 today were all of this kind.
- **Never quietly (major version, with a path):** rename a field, remove one, make an optional field required, change what a field means. Each of these breaks cards that already exist. That is the one case transcend-and-include forbids, so it needs v2 plus a script that upgrades the old cards.
- The check enforces it: `protocol: etalon/v0` and `etalon/v1` both stay valid. A new version must accept the old cards.

## 7. Why it matters: from craft to infrastructure
> Sasha, 2026-12-17: «wait WHAT? This sounds major. Please help me grok it.»

*(Evolver, interpretation)* A **craft** lives in a master: it works as well as the master reads, judges and connects, and it grows only as fast as the master's attention. An **infrastructure** lives in a form: the form does the reading, judging and connecting, so it grows as fast as people use it. Until 2026-12-16 the etalons were a craft with one interpreter, Sasha (and AIs rereading the prose). Since 2026-12-17 a machine can read every etalon, check it, list it and chain it. Mail, roads and the internet crossed the same line: from «someone who knows the way» to «a shape anyone can follow». The master stops being the bottleneck and becomes the keeper of the form.

### Network effects: who comes first
> Sasha, 2026-12-17: «So there is network effects then? They will want to see players on it first?»

*(Evolver, interpretation)* Yes, two-sided: authors come where players are, and players come where the shifts are. The usual trap is that each side waits for the other. Ours is softer for three reasons: **we are already the first side** (49 etalons and the game's players exist before any outside author); **the first wave is curated and personal**, so nobody arrives at an empty room; and **the card is useful alone** (it sharpens an author's offer even with zero traffic). The third effect, unique to a protocol: each new etalon makes the others more useful through chains, so value grows faster than the count.

### Open cards, closed running (Sasha's decision, 2026-12-17: «Keep cards public»)
The cards and feeds (`/etalons.json`, `/holomaps.json`) stay public: seeing is the shop window, so makers and players can discover chains. Running an etalon with calibration, enrichment and author payouts happens inside our console. Same split as open blueprint, paid container.

### The enrichment rule: every run leaves the etalon better (Sasha, 2026-12-17)
> «what if we ran this with every prompt Meta-Etalon runs: ...and as you do this, update whatever etalon you touch wherever you see an enrichment potential. … Is this what I think it is? a launch sequence for Meta-Etalon's recursive self-improvement?»

*(Evolver)* Yes, with one guard. This is note 5 of the Etalon of Symbiotic Self-Improvement («Grows from use»: every run leaves its etalon better, Technology 204) turned from a hope into a standing instruction. The CI already closes the loop: a changed card rebuilds the router and the feed on push. **Guard:** an agent may add (a sharper example, a new check, a `feeds` link it actually used, a calibration line); a change that removes or changes meaning is a major version and waits for the author's yes (§6). Each enrichment is logged in the card's changes line, so the self-improvement leaves a trail. Lives in the Holonic Console skill (`.claude/skills/holonic-console/SKILL.md`), step 4.

**Architecture, resolved (Sasha asked: an etalon for updating etalons in each etalon, or the etalon of etalons?):** one rule, one home. The rule lives here (the protocol, which every card already declares through `protocol: etalon/v1`); the procedure lives in the console skill. **No etalon repeats it.** A card saying `protocol: etalon/v1` is the mention: it means «I can be enriched under §6». The Meta-Template (the etalon for making etalons) births new ones; enrichment improves existing ones; both obey §6. Same pattern as HTTP: a page does not restate HTTP.

**v1.4: the command travels on every card (Sasha, 2026-12-18).**
> Sasha, 2026-12-18 21:27 MST, verbatim: «And as you do this, update whatever etalon you touch wherever you see a potential for enrichment in quality. Add this command to each button on the console, and to every etalon, including the most growth-hierarchy-wise top ones.»

**Status: approved by Sasha 21:27** (his message is the explicit yes to this change of the core). This supersedes «no etalon repeats it» above: the rule still has one home (this section) and one procedure (console skill step 4), but the *command* is now carried as the `enrich:` field on every card (§2): templates, holomaps (`holomap/v1` cards), the meta-template, and the top docs, the Meta-Meta-Etalon ([project-map.md](project-map.md)), the Meta-Etalon ([etalon.md](etalon.md)), this protocol and [documentation_etalon.md](documentation_etalon.md), which carry it as a marked «Enrichment command» line under their title. Why carry it rather than point to it: a card is often read alone (by an agent fetching `/etalons.json`, by a Console button pressed far from this repo), and a pointer it never follows does nothing. Every Console button is a card, so every button press carries the command. The text:

> **Enrichment command:** Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`.

**When the architecture itself changes** (e.g. skill trees restructure): cards hold pointers, not copies, and every table is regenerated from cards on push. So a structural change is: change the spec (major version), migrate the cards with one script, push; CI recalculates everything. Cost is one migration script, not a hand rewrite.

### Protection of the core as every touch updates the whole (Sasha, 2026-12-18)
> Sasha, 2026-12-18 16:59 MST, verbatim: «Кстати, реально же лонч сиквенс! Дальше любое касание системы - обновляет всю систему включая самое самое ядро, так? Нужны ли какие-то автоматические системы защиты? или рано? или можно фазово это делать?»

**Status: approved by Sasha, 2026-12-18 20:22 MST** («да!! это очень круто!!!… делай как рекомендуешь!»). *(Evolver, recommendation; confidence high on the principle, medium on the phase triggers)* Yes, a launch sequence: every run may enrich what it touches, and the core is touched too. Protection is needed now, but only the cheap kind; the rest comes in phases, each switched on by a real trigger, not by a date. Rule: **touches flow freely at the edge, slowly toward the core.** Like a tree: leaves change daily, the trunk by rings.

| Phase | Trigger | Protection |
|---|---|---|
| 0 · Now (one author + agents) | already true | (1) **Add, never break** (guard above): meaning changes are a major version and wait for the author's yes. (2) **Core list**: the Meta-Etalon, this protocol, the ToE, core product flows and the start screen change only with Sasha's yes to that exact change; agents may propose, not write. (3) **Trail**: every enrichment logged in the card's changes line; git keeps every version, so any step can be rolled back. (4) **CI gate**: `etalons:check` must pass on every push. |
| 1 · First outside authors | first adopted or confirmed module | Their card changes only with their yes; a diff of meaning (not wording) is shown to them; core files get an owners rule in the repo, so a pull request touching them needs Sasha's review. |
| 2 · Many authors, money moving | first author payout | Tellings that trigger payment pass verification (micro-phenomenology markers) and a fraud check; a meaning change to a module with paying shifts waits a cool-down and can be reverted within it. |
| 3 · Self-governance | authors ask to steward | Each part of the whole is governed by those who hold its modules; the core keeps a slow, high bar (several yeses). |

**Why not more now:** heavy locks before outside traffic exist would slow the one thing that matters at this stage, the whole learning from use. **Why not less:** the core is touched by every run, and one drifting sentence in the core changes every etalon that reads it.

## 8. The test (decides v2, or a step back)
v1 **earns v2** (a public spec page and an import path from other repos) if, by **2027-01-15**, one of these happens:
1. **S9 test (Hark):** two etalons from different authors combine through `feeds` with no manual mapping.
2. **Author test:** one module author outside the core goes through §5 alone and reaches L2.

Already passed on day one: the router's list of templates is generated from the cards (registry.md), so agents now read one source instead of keeping a table by hand.
If neither 1 nor 2 happens, freeze at v1: the cards stay as cheap structure, and no spec site gets built. Ownership records (Hark's web3 reading) stay a hypothesis until test 1 passes.

> **Submission check, centre rule (2026-12-29, Sasha 2026-12-29 21:05 MST («отлично! делай, пожалуйста задокументируй все что считаешь нужным там где релевантно»)):** a module or etalon brought to the Meta-Meta-Etalon names which uniqueness it manifests and how, its function (rim) and its body (inside). No answer to the first question, no place on the map. See [what-we-build.md](./what-we-build.md) §1.
