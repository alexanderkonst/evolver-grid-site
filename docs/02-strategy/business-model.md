# Business model v0.1: every money flow in one place

> **Status: v0.1, hypothesis until a lawyer and an accountant; nothing here is published as terms.** `LICENSE.md` and `DISTRIBUTOR_AGREEMENT.md` stay the only texts in force. Assembled by Evolver 2026-12-19 on Sasha's «ок, все да, делай.» (04:21 MST) and «запускай остальное» (04:51 MST), issue #738. Order Sasha set (roadmap, «License revision: WIP»): business model, then licence text ([`license-revision-draft.md`](./license-revision-draft.md)), then a lawyer, then his yes to publish.
>
> **Single home.** Every money flow lives here. Other files link here and do not restate a rate. Prices of current products live only in [`product_brief.md` §0](../04-products/product_brief.md); this file does not copy them.
>
> **Marking.** **Decided** = Sasha said it, with date and his words. **Guess** = Evolver's reading, for Sasha to check. No private names or amounts of individual deals appear here (public repo).

---

## 1. The map in one table

| # | Who pays | Whom | For what | How much | Status |
|---|---|---|---|---|---|
| F1 | Buyer | The author of the module | A module, session or container | Set by the author (see F7) | **Decided** |
| F2 | Author of a module | The game | Buyers who came through the free part of the game | ~10% of that sale, a voluntary gift | **Decided** |
| F3 | Founder in the collective | The founder collective | Belonging, shared infrastructure | 10% of sales while in the collective | **Decided**, «leaning simple» |
| F4 | Partner with a community | Sasha (and partner) | Sasha runs the process for the partner's community | 66% Sasha / 33% partner | **Decided** |
| F5 | Licensee (runs the method under their own brand) and node (runs a village or a network branch) | The licensor and the network | The right to run it | 10% of revenue, **a licence condition, not a gift** | **Decided** |
| F6 | Player | The platform, for the strong AI | **Tokens** for the strong model | Price and pack sizes open | **Decided** (tokens); price **open** |
| F7 | Player | Any helpful author | A tip, whatever the module cost, free included | The player's choice | **Decided** |
| F8 | Investor or lender | The company | Funding | No equity; capped revenue share or debt | **Decided** |
| F9 | The company | The model provider (via Lovable) | Model cost of the AI | Passes through Lovable | **Decided** (who holds the card) |

---

## 2. Each flow, with its source

### F1 · Buyer → author: the author sets the price
- Three ways to take a module: **free**, **low with the AI**, **higher in a container with the author** (the real person who made it). The author sets any price and changes it whenever and however they want. (Sasha, 2026-12-16 00:07 MST, [`set-assembly.md`](./set-assembly.md) Decisions 3 and 4.)
- On partner modules the sale happens **on the author's own site, on the author's terms**; the author handles their own taxes and payment fees. ([`partner_offer.md`](./modular_collaboration/partner_offer.md), terms.)
- **Guess:** inside the platform's own checkout (if it ever sells for authors) the split belongs to F2 and the open ledger idea in [`etalon_birth_and_money_flow.md`](../core/etalon_birth_and_money_flow.md); that file is a hypothesis and conflicts with F2 (see risk R2).

### F2 · Author → the game: a voluntary gift, about 10%
- **Rule (Sasha, 2026-11-22):** the author sells on their own; **when the game brings a buyer**, the author gives the game a voluntary gift (10% recommended). **No payouts to bringers**, no shared pots; money goes one way only: author → game. A mandatory 10% tied to sales is a commission in substance, so it stays a gift on trust. ([`partner_offer.md`](./modular_collaboration/partner_offer.md), «Why it is built this way».)
- **Refinement (Sasha, 2026-12-15 21:00 MST, as recorded in issue #738):** the gift applies **when the buyer came through the free part of the game**. A buyer the author brought on their own owes nothing. The verbatim of this line was not found in the repo; the wording is carried from the issue.
- **Social-contract wording** (to change on the site and in the partner docs): «When the game brings me a buyer **through the free part of the game**, 10% of that sale goes to the game as a gift. …». Docs updated in this PR; the site string `SOCIAL_CONTRACT_TEXT` in `src/lib/partnerIntake.ts` follows in a code PR (this PR is docs only).
- Tax note, already in the partner offer: a payment made because the game brought a buyer is income for the receiver in substance, whatever it is called. The game declares what it receives. Open: how it books it, with an accountant, before real money moves.
- **Supersedes** for partner modules the older author split 66.6/33.3 (buyer brought by the platform) and 90/10 (buyer brought by the author), decided 2026-10-30 ([`monetization_strategies.md` §6](./monetization_strategies.md)); those assumed payment inside the platform.

### F3 · Founder → founder collective: 10%
- **10% of sales while in the collective** (Sasha, 2026-12-15, «leaning simple», as recorded in issue #738). The verbatim was not found in the repo.
- Existing terms this sits on ([`collective_terms_roadmap.md`](./collective/collective_terms_roadmap.md)): the 10% stays the same while who holds it changes: today Sasha as steward, partly funding shared infrastructure; through 2027–2028 it moves step by step to an entity the members govern. **Cap (Sasha, 2026-11-25 18:06 MST):** the 10% runs until the member's revenue grows 10x from where it was on joining, then renews on the same terms unless either side decides not to.

### F4 · Partner brings a community, Sasha runs the process: 66 / 33
- **66% Sasha / 33% partner** when the partner brings their community and Sasha runs the process (Sasha, 2026-12-03, as recorded in issue #738). The verbatim was not found in the repo.
- **Guess:** this is the live form of product-brief row 7 («Провожу для твоих клиентов», earlier written 50/50) and of the white-label host split in [`community_whitelabel_spec.md`](./community_whitelabel_spec.md) (earlier 50/50). The brief's figures should be aligned to this once Sasha confirms (risk R3).

### F5 · Licensee → licensor, node → network: 10% as a licence condition
- **10% of revenue, a condition of the licence, not a gift** (Sasha, 2026-12-19 04:21 MST: «ок, все да, делай.»). It matches the promise already on the site: «Going commercial? 10% revenue share, you keep your brand.» (`src/locales/en/common.json`, `footerCommercialLine`).
- **Who issues the licence:** Integral Transformation Inc. (2026-12-19 04:21 MST; **hypothesis until a lawyer**). Until then the licensor in `LICENSE.md` is Sasha personally.
- This is the one flow that is **enforceable by contract**, unlike F2. That is the whole difference between a gift and a condition, and it is why the two must never be mixed in wording.

### F6 · Player → platform: tokens for the strong model
- The cheap model is free; people buy **tokens** for the strong model, and the tokens cost us something (Sasha, 2026-12-19 04:21 MST: «просто токены, люди покупают токены, нам стоят сколько-то эти токены»).
- Model cost runs through Lovable on Sasha's personal card now; **switch to the company card in January** (same message).
- **Open (Evolver's):** token price and pack sizes; how the sale is taken: Lovable payments, or Stripe, which stays untouched until Sasha lifts «Страйп пока не трогай». **Guess:** price tokens at cost plus a margin that covers failed payments and support, and show the player the price per task, not per token.

### F7 · Player → author: tips
- A person can tip any helpful author, whatever the module cost, free included; the author can reply with a personal message (Sasha, 2026-12-16, [`set-assembly.md`](./set-assembly.md), «стопудово внедряем»). Mechanics (rail, community share, receipts) wait for this document; **Guess:** tips go straight to the author with no cut, which keeps F2 the only gift to the game.

### F8 · Funding instruments
- **No equity.** Capped revenue share or debt only (Sasha, 2026-11-04, recorded in [`collective_terms_roadmap.md`](./collective/collective_terms_roadmap.md), «What stays from the steward-ownership path»). The entity is designed to be unsellable ([`commons_treasury_evolution.md`](./commons_treasury_evolution.md)).
- **Path of money** (Sasha, 2026-12-15, internal): repay the debt first, then a foundation for Sasha and his family, then growth of the project; after that money becomes the community's business ([`shared-world-rules-synthesis.md`](../core/synthesis/shared-world-rules-synthesis.md) §5).

### F9 · Current products and prices
- Only in [`product_brief.md` §0](../04-products/product_brief.md). Not restated here.

---

## 3. One screen: the money-flow diagram

```mermaid
flowchart LR
  P[Player] -- "F1 price set by the author" --> A[Author of a module]
  P -- "F7 tip" --> A
  P -- "F6 tokens for the strong AI" --> G[Platform and the game]
  A -- "F2 voluntary gift ~10%, buyer came through the free part of the game" --> G
  F[Founder in the collective] -- "F3 10% of sales" --> C[Founder collective]
  PT[Partner with a community] -- "F4 66% Sasha / 33% partner" --> S[Sasha runs the process]
  L[Licensee or node] -- "F5 10% of revenue, licence condition" --> LI[Licensor: Integral Transformation Inc., hypothesis]
  G -- "model cost via Lovable" --> M[Model provider]
  I[Investor or lender] -- "F8 capped rev share or debt, no equity" --> LI
  LI -. "steward now, entity the members govern later" .- C
```

Solid arrows are decided flows; dotted is the planned handover of who holds the collective's money (2027–2028).

---

## 4. Answers to Sasha's 2026-12-15 questions

*Evolver's analysis. Everything below is **guess** until Sasha checks it. Precedents are from general knowledge and public documents named in §4.3, not re-verified by search on 2026-12-19.*

(Sections 4.1 to 4.4 follow in the next commit of this PR.)
