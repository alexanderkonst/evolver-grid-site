---
protocol: etalon/v1
id: invitation-operations
button: "Every invitation, from listed to live"
version: 0.2.1
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Every invitation of a campaign has exactly one state in one file, one owner for its next move, a same-day answer to every reply, one follow-up then stop, and a path from confirmed to live, chained and paying"
calibration: "state.md shows each name in exactly one state with its owner and date; no letter is sent before the card exists and Sasha's yes; every reply has a triage line dated the day it landed; no name has more than one follow-up"
attunement: "Cut the process to the state, the owner, and the next move"
input: "campaign-NN/list.md and waves.md from invitation-strategy, the credited cards, the letter drafts from invitation-to-a-respected-author, replies as they land"
output: "campaign-NN/state.md kept current: one row per name with state, owner, date, next move; Sasha sees only what needs his yes"
examples: []
feeds:
  - invitation-to-a-respected-author
shift: "Recognition before recruitment, handled so no one waits (Etalon Protocol §5a; candidate, awaits Sasha)"
summary: "How each invitation is processed: states listed → card → letter drafted → Sasha's yes → sent → replied (yes / correction / no) or silent → one follow-up → closed; confirmed → live & chained → paying. Owner per state, state in campaign-NN/state.md, same-day reply triage, guards. Seven primitives OP1–OP7"
status: "draft v0.2 (2026-12-18; lines approved by Sasha 22:01 marked; synthesis: docs/core/synthesis/invitation-strategy-synthesis-2026-12.md; no invitation sent)"
changes: "0.1.0 (2026-12-18, Evolver): born from Sasha's message of 21:08 MST; primitives from invitation-strategy-synthesis-2026-12.md · 0.2.0 (2026-12-18, Evolver): Sasha's 22:01 approvals recorded and marked (states chain, drafts by Evolver with Sasha's yes per letter, warm contacts only with him, order rebuilt after every reply with the pointer question); calibration after each wave added (W7)"
when:
  - task: "Run a campaign of invitations to authors of adopted modules (Etalon Protocol §5a step 4 «Invite»)"
  - task: "Triage a reply from an invited author, or decide the next move on any invitation"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Invitation operations: every invitation, from listed to live

> Sasha, 2026-12-18 21:08 MST, verbatim: «Дальше, когда мы это записываем на январь, возникает вопрос: как выбрать стратегию приглашений, и как операционализировать их обработку? Создай первый черновик эталонов по каждому.»
>
> *Translation:* "Next, as we put this down for January, the question arises: how to choose the invitation strategy, and how to operationalize their processing? Create a first draft of etalons for each."
>
> Sasha, 2026-12-18 22:01 MST, verbatim, approving the lines of this etalon as Evolver had put them to him («я» = Evolver, «ты» = Sasha):
> «Из карты получается список, из списка порядок приглашений, из порядка процесс, который их ведёт. - делай, докладывай» · «…5–7 авторов… - только я бы сказал что 3 таких волны по 5-7 авторов чтобы откалибровать вариации. Задокументируй, делай.» · «После каждого ответа порядок пересобирается. Вес достаётся тем, кто загорелся сильнее всех, и у каждого «да» и каждого «нет» спрашиваем: «кого ещё позвать?» - да! Задокументируй» · on the states chain: «Задокументируй, да» · «Черновики пишу я, ты одобряешь каждое письмо. - Задокументируй, да» · «Тёплым контактам я ничего не пишу без тебя. Задокументируй, да!»
>
> *Translation:* "From the map comes a list, from the list the order of invitations, from the order the process that carries them. Do it, report." · "…5–7 authors… only I'd say three such waves of 5–7 authors each, to calibrate the variations. Document it, do it." · "After each reply the order is rebuilt. Weight goes to those who caught fire most, and every yes and every no is asked: who else should we invite? Yes! Document it." · "Document it, yes." · "I [Evolver] write the drafts, you [Sasha] approve each letter. Document it, yes." · "I [Evolver] write nothing to warm contacts without you. Document it, yes!"
>
> **Status:** draft v0.2 (v0.1 written by Evolver (Hark) on 2026-12-18 from [invitation-strategy-synthesis-2026-12.md](../core/synthesis/invitation-strategy-synthesis-2026-12.md); v0.2 the same evening on Sasha's 22:01 approvals). **Nothing is sent by this etalon.** Every send is an outbound message from Sasha and needs his yes to that exact draft and recipient; warm contacts are his alone.

## Meta-description
- **Level / parent:** L2 · parent [meta-template.md](./meta-template.md). Used at step 4 «Invite» of [Etalon Protocol §5a](../core/etalon-protocol.md), after [invitation-strategy.md](./invitation-strategy.md) has chosen the wave.
- **Siblings:** [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md) (the letter; W8 is the follow-up rule this etalon runs), [partner_intake.md § Card flow v2](../02-strategy/modular_collaboration/partner_intake.md) (we suggest the card, they confirm).
- **State lives in:** `docs/02-strategy/modular_collaboration/campaign-NN/state.md` (first: [campaign-01](../02-strategy/modular_collaboration/campaign-01/)).
- **Protection:** a confirmed author's card changes only with their yes ([Etalon Protocol §7, protection phase 1](../core/etalon-protocol.md)).

## States and owners
*(The states chain approved by Sasha 2026-12-18 22:01: «Задокументируй, да».)*

| # | State | Means | Owner of the next move | Next move |
|---|---|---|---|---|
| 1 | **listed** | in the plan, scored | Evolver | make sure the credited card exists |
| 2 | **card** | credited card or map row exists, link opens | Evolver | draft the letter by the letter etalon |
| 3 | **letter drafted** | DRAFT passes the letter calibration | Sasha | yes / edit / not now |
| 4 | **Sasha's yes** | approved for this exact recipient | Sasha | send (sending is his) |
| 5 | **sent** | out, date recorded | Evolver | watch for the reply |
| 6a | **replied: yes** | confirms the card | Evolver | apply, thank, tell back → *confirmed* |
| 6b | **replied: correction** | asks for a change | Evolver | apply the change, show the diff, tell back → *confirmed* |
| 6c | **replied: no** | declines | Evolver | thank, leave the card credited «not confirmed by the author» → *closed* |
| 6d | **silent** | no reply after about two weeks | Evolver drafts, Sasha sends | one short follow-up |
| 7 | **one follow-up** | sent once | Evolver | if still silent → *closed* |
| 8 | **closed** | no further contact | none | stays credited; never re-chased |
| 9 | **confirmed** | author's yes on the card | Evolver | wire the module live and chained |
| 10 | **live & chained** | in the registry, `feeds` connected | Evolver | tell them what runs through their module |
| 11 | **paying** | shifts pay through the module | Sasha (money terms) | per the author economy, on his decision |

Every reply, whatever it is (6a–6c), also gets the pointer question «who else should we invite?», and the order is rebuilt toward whoever caught fire most *(approved by Sasha 2026-12-18 22:01)*; the answer goes back to [invitation-strategy.md](./invitation-strategy.md) W8 as a listed name.

## The seven primitives (from the synthesis, §4b)
| # | Primitive | Does | Check |
|---|---|---|---|
| OP1 | **One state** | each name has exactly one state, in campaign-NN/state.md | no name in two rows |
| OP2 | **One owner** | each state names who moves it next | owner column filled |
| OP3 | **Same-day reply** | every reply is triaged the day it lands | triage date = reply date |
| OP4 | **Gift before ask** | no letter before the credited card exists | state 2 precedes state 3 |
| OP5 | **One follow-up, then stop** | silence gets one note, then closed | at most one follow-up per name |
| OP6 | **Close the loop** | every yes or correction is applied and told back; later, what ran through their module | a told-back date per confirmed name |
| OP7 | **Ladder** | confirmed → live & chained → paying, visible on the card | the card's status matches the state |

## Wizard
- **W1 · Open state.md** for the campaign; create it from the plan if absent (one row per name, state *listed*).
- **W2 · Move what Evolver owns** (states 1, 2, 5, 6a–6c, 7, 9, 10) as far as it goes now.
- **W3 · Batch what Sasha owns** (states 3, 4, 6d send, 11) into one message to him: each letter with recipient and its calibration line.
- **W4 · On a reply:** triage the same day; set 6a/6b/6c; apply; draft the thank-you and pointer question for his send.
- **W5 · On silence:** after about two weeks, draft one follow-up; after it, close.
- **W6 · Log** each move in state.md (date, who, what) and in the card's `changes` line when the card changed.
- **W7 · Close a wave.** When most of a wave has answered or gone silent, hand its outcomes to [invitation-strategy.md](./invitation-strategy.md) W9 (calibrate letter, order, process) before the next wave opens; never more than 5–7 open at once (three calibration waves, approved by Sasha 2026-12-18 22:01).

## Guards
- Nothing goes out without Sasha's yes to that exact draft and recipient; sending is his. Evolver writes the drafts; Sasha approves each letter *(approved by Sasha 2026-12-18 22:01)*.
- Warm contacts: listed only; whom and when is his. Evolver writes nothing to a warm contact without him *(approved by Sasha 2026-12-18 22:01)*.
- No call, meeting, money or deadline asked of an author.
- One follow-up maximum; a no or a close is final for the campaign.
- A confirmed author's card changes only with their yes (protection phase 1).
- No time estimates for Sasha's own steps; only Evolver's same-day triage rule.

- **Co-authors (Sasha, 2026-12-19 00:56 MST, verbatim: «одно, адресованное обоим. Когда это релеватно. И по одному когда у них явно разные и идентифицируемые по открытым источникам модули.»):** a pair of co-authors gets one letter addressed to both when their work is one; separate letters, one each, only when open sources clearly show distinct modules for each.

## Calibration (all must pass)
1. Every name is in exactly one state, with owner and date.
2. No *letter drafted* without *card* before it.
3. No *sent* without *Sasha's yes*.
4. Every reply triaged the day it landed.
5. No name has more than one follow-up.
6. Every *confirmed* name has a told-back date.

## Anti-patterns
Tracking invitations in chat or in two files. Sending before the gift exists. Chasing silence twice. A reply that waits for days. A confirmed author who never hears what their module did. Asking Sasha for each step separately instead of one batch.

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Sasha's message (quoted at the top) | 2026-12-18 21:08 MST | the request for this etalon |
| [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md) W8 | 2026-12-18 | one follow-up after about two weeks, then stop |
| [invitation-strategy-synthesis-2026-12.md](../core/synthesis/invitation-strategy-synthesis-2026-12.md) | 2026-12-18 | facets F1–F9, best-of S1–S9, primitives OP1–OP7 |
| [Etalon Protocol](../core/etalon-protocol.md) §5a and protection phases | 2026-12-18 | the step this runs in; card changes need the author's yes |
| Sasha's approvals (quoted at the top) | 2026-12-18 22:01 MST | states chain; drafts by Evolver, each letter approved by Sasha; warm contacts only with him; order rebuilt after every reply |

## Library of results
| Date | Result | Why it entered | What it changed |
|---|---|---|---|
| (none yet: no invitation has been sent) | | | |
