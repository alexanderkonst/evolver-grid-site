# Row 30 · Business DNA in one button (spec v1, Evolver, 2026-12-22)

Issue: [#877](https://github.com/alexanderkonst/evolver-grid-site/issues/877) · Roadmap row 30 · extends 4.1 delivery (#869/#872).
Sasha's words: see the issue thread (2026-12-22 22:28–22:57 CST). Status of this spec: draft by Evolver, decisions marked *Sasha* are his.

**Contract.** Когда я прошёл полный профиль и стою у камня · Было: мог только ответить на вопросы готовности · Стало: могу одной кнопкой получить шесть артефактов ДНК бизнеса и отправить их Саше на проверку вместе с ответами.

## 1. What the player gets
Six artifacts (*Sasha*, 22:57 CST): **Uniqueness/Shadow · Myth · Tribe (unique client) · Transition · Shift · Tagline (USP)**. Each with a specificity score 0–10 (same scale as UBB `SpecificityBadge`).

## 2. Flow
1. On the Excalibur page, under the readiness rite (`src/components/excalibur/ReadinessEntry.tsx`), a card «ДНК бизнеса одной кнопкой» appears only when the profile is complete (same gate as readiness today).
2. Sources first (*Sasha*, 2026-12-23 10:45 CST: «нам нужно убедиться что они линкдин и личную страницу дадут, и ИИ их возьмет в расчет»). Before the button, two required fields, saved to the profile: LinkedIn URL and personal page URL. LinkedIn blocks robots and our server cannot save another person's profile, so the simplest path (*Sasha*, 2026-12-23 11:58 CST: «просто ссылку на их профиль, а мы дальше его как пдф можем сохранить не? Или как проще всего?»): beside the LinkedIn link, one upload «Скачай свой профиль в PDF: на своей странице LinkedIn нажми Ещё → Сохранить в PDF» (LinkedIn's own button, one click), required *(Evolver, recommendation)*. Server extracts the PDF text (≤20k chars). No paste field. The button stays disabled until the link, the page URL and the PDF are given and the page URL answers.
2a. Button «Собрать мою ДНК бизнеса · $13» (*Sasha*, 2026-12-23 10:45 CST: «13 долларов норм»; was $3). Payment: Stripe Payment Link URL from setting `UBB_DNA_PAYMENT_LINK` (Stripe hold lifted 2026-12-23); while unset, the button works only for accounts in `UBB_DNA_TEST_EMAILS`, others see «Скоро».
3. Run: progress line with six steps («Уникальность и тень… Миф… Племя… Переход… Сдвиг… Слоган»), ~2–4 min.
4. Result screen: six cards, each with its score; button «Отправить Саше на проверку».
5. Sent → the six go with the readiness answers into Sasha's email (`_shared/excaliburMail.ts`) and the admin list (`src/pages/admin/ExcaliburReadinessAdmin.tsx`); the player sees «На проверке у Саши».
6. Verdict (existing): «Да, готов» opens the stone. «Пока нет» now carries one door chosen by Sasha: group online FMF / Excalibur session (default, *Sasha* 22:53) · quiz · Uniqueness session · AI training · build · their modules. Player sees the door and his line. Re-run allowed once per moon.

## 3. Model (Evolver's recommendation)
- Inputs to both steps: profile + personal page text (server fetch, HTML stripped, ≤20k chars) + LinkedIn PDF text. Each artifact names which sources it used (`sources: [profile, page, linkedin]`); step B rejects and rewrites any artifact that ignores both page and LinkedIn. Sasha's mail and admin show the two links beside the six.
- Step A: cheap model (current gateway model used by UBB, prompts from `supabase/functions/_shared/ubb-prompts.ts` for these six) drafts all six in order, each seeing the previous.
- Step B: one flagship call (Claude Opus 5.6, `ANTHROPIC_API_KEY` in Supabase secrets) reads profile + six drafts together, returns improved six + score each, as JSON.
- No key set → step B uses the gateway's strongest available model; the run still completes.
- Cost log per run (tokens in/out, $), monthly cap `UBB_DNA_MONTHLY_CAP_USD` (default 50). At the cap: button shows «Скоро снова», Sasha gets one email.
- Estimate (guess): ~$0.3–0.6 a run. Check on first runs.

## 4. Files (builder may adjust names, not scope)
- New edge function `supabase/functions/generate-business-dna/index.ts` (steps A+B, cost log, cap check).
- New migration: table `business_dna_runs` (user_id, status, artifacts jsonb, scores jsonb, cost_usd, model_a, model_b, created_at, sent_at, door). RLS: owner reads own; admin reads all.
- `src/components/excalibur/BusinessDnaCard.tsx` (button, progress, result, send).
- `src/data/businessDnaCopy.ts`: every line RU/EN/ES.
- Extend `send-excalibur-readiness` mail and `ExcaliburReadinessAdmin.tsx` with the six + scores, a side-by-side compare of ≥2 founders, and the door picker on «Пока нет».
- Tests: unit for cost cap and gate; e2e `e2e/tests/business-dna-877.spec.ts` (gate, run with mocked model, send, verdict with door).

## 5. Copy (RU · EN · ES)
- Card title: «ДНК бизнеса одной кнопкой» · «Business DNA in one click» · «ADN de tu negocio en un clic»
- Sub: «Шесть артефактов твоего бизнеса за пару минут. Потом Саша проверит и скажет, куда дальше.» · «Six artifacts of your business in a couple of minutes. Then Sasha checks them and tells you where to go next.» · «Seis artefactos de tu negocio en un par de minutos. Luego Sasha los revisa y te dice a dónde seguir.»
- Button: «Собрать мою ДНК бизнеса · $3» · «Build my business DNA · $3» · «Crear mi ADN de negocio · $3»
- Send: «Отправить Саше на проверку» · «Send to Sasha for review» · «Enviar a Sasha para revisión»
- Waiting: «На проверке у Саши» · «With Sasha for review» · «En revisión con Sasha»
- Cap: «Скоро снова» · «Back soon» · «Pronto de nuevo»
- Soon (no payment yet): «Скоро» · «Soon» · «Pronto»

## 6. Done when
Incomplete profile → no card · missing LinkedIn link, page or LinkedIn PDF → button disabled · every artifact lists page or linkedin in its sources · test account → run → six cards with scores saved · send → Sasha's mail and admin show them, compare view ≥2 founders · «Пока нет» + door → player sees door and line · cap reached → «Скоро снова» + one email · RU/EN/ES · six Bar checks of the roadmap.
