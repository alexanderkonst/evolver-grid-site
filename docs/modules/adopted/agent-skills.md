---
protocol: etalon/v1
kind: adopted-module
version: 0.1.0
parent: meta-template
examples: []
status: "adopted, not yet confirmed by the maintainers"
changes: "0.1.0 (2026-12-19, Evolver): adopted card written for wave 1 of the seven-wave map (Sasha, 2026-12-18 23:38 MST); facts from agentskills.io and github.com/agentskills/agentskills, opened 2026-12-19"
id: agent-skills
button: "Your method, loaded by any agent that reads the format"
author: Agent Skills (open standard, originated by Anthropic; maintained in the agentskills GitHub organization)
license: "Card text CC BY-NC-SA 4.0 (Evolver Grid docs); the Agent Skills specification stays its maintainers': code under Apache 2.0, documentation under CC-BY-4.0 per the repository page"
etalon: "A method is a folder with one SKILL.md file: a name and a description at minimum, then instructions; an agent loads the name and description first, the full instructions only when a task matches, and runs bundled scripts or references on demand"
calibration: "Does the folder carry a name, a description that says when to use it, and instructions an agent can follow with nothing else; does the agent load the full text only when the task calls for it?"
attunement: "Write the description so an agent knows when the skill is relevant, and keep the rest for when it is"
input: "A named method (a library entry) with its purpose, steps and credit"
output: "A skill folder any skills-compatible agent can find and load, carrying its author's name"
feeds: [shape-up]
summary: "Agent Skills: the open SKILL.md format with progressive disclosure (discovery, activation, execution); the loading link of the Self-Improving Library of Methods"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Agent Skills, adopted

> Sasha, 2026-12-18 23:38 MST, verbatim: «Пиши все письма для первой волны… находи ключевые модули которые образуют полные цепочки.» Home and card shape decided by Evolver.
>
> **Disclosure:** the drafting agent runs on a model made by Anthropic, where the format began. The card describes the open standard as its own page states it; no relationship is asserted.

## Who
The format was «originally developed by Anthropic, released as an open standard, and has been adopted by a growing number of agent products»; the standard «is open to contributions from the broader ecosystem» ([agentskills.io](https://agentskills.io/), opened 2026-12-19). The specification and docs live at [github.com/agentskills/agentskills](https://github.com/agentskills/agentskills) (opened 2026-12-19): code under Apache 2.0, documentation under CC-BY-4.0, with `CONTRIBUTING.md`, `GOVERNANCE.md` and `MAINTAINERS.md` listed there (their contents were not shown in the pass; named maintainers are **to find**).
**Contact route:** the GitHub repository's discussions and the Discord linked from agentskills.io («Come join the discussion on GitHub or Discord»).

## Their work, in their own frame
> «Agent Skills are a lightweight, open format for extending AI agent capabilities with specialized knowledge and workflows. … a skill is a folder containing a `SKILL.md` file. This file includes metadata (`name` and `description`, at minimum) and instructions that tell an agent how to perform a specific task.» Agents load skills in three stages: **discovery**, **activation**, **execution** («progressive disclosure»). ([agentskills.io](https://agentskills.io/))

## Its role in the whole: the loading link
**Load.** A method named in the library becomes a card an agent can find and run when a task asks for it. In our map this is the «catalog and router» row (3.3) and the «console of etalons» row (4.2), both graded **full** against Agent Skills ([facet 3](../../core/synthesis/module-map-facet-3-meta-etalon.md), [facet 4](../../core/synthesis/module-map-facet-4-console.md)). Our modules: [template-router](../../templates/template-router.md) · [registry](../../templates/registry.md) · [console-button](../../templates/console-button.md).

## The unlock
A skill packages «procedural knowledge» so agents can run it. In the whole, the method is also somebody's mastery: the skill carries its author's name, every run leaves a signed record, and the author is seen, and paid, where the skill is run ([etalon_birth_and_money_flow](../../core/etalon_birth_and_money_flow.md)). The same folder, plus authorship and a record of use, lets a method written by a human outside any AI company reach every agent that reads the format.

## Together with
[liberating-structures](./liberating-structures.md) · [shape-up](./shape-up.md) · [tools-for-thought-matuschak-nielsen](./tools-for-thought-matuschak-nielsen.md) · [hypercerts](./hypercerts.md) · [deming-pdsa](./deming-pdsa.md)

**The whole these six make: a self-improving library of methods** (the six steps are listed on the [liberating-structures](./liberating-structures.md) card; this card is step 2, **Load**).

## Where it plugs in
[Etalon Protocol §5a](../../core/etalon-protocol.md#5a-adopted-modules-keep-being-you-and-the-whole-fits-you-sasha-2026-12-18) · [seven-wave-map](../../02-strategy/modular_collaboration/seven-wave-map.md) (wave 1, link 2) · [module map](../../core/synthesis/meta-meta-etalon-module-map-2026-12.md) (B14)

## Credit and license
Credit: the Agent Skills maintainers and contributors, and Anthropic as originator. This card's text is CC BY-NC-SA 4.0 under the repository's [docs license](../../../LICENSE.md); the specification stays its owners'. Status: adopted, not yet confirmed by the maintainers.
