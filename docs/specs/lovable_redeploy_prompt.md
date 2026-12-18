# Lovable redeploy prompt — pending code changes awaiting deploy

Sasha has no direct Supabase dashboard access; all deploys go through Lovable,
where he gets two prompts a day. This file holds the standing, copy-paste-ready
redeploy request so pending fixes can be batched into a single prompt instead
of burning a slot per function.

**How to use:** copy the numbered prompt below verbatim into Lovable. After a
batch deploys, delete its entry from this file (or move it to a "done" note in
the session log) so the file only ever holds what's still pending.

---

## Pending

### 8. Shift tellings table (2026-12-18) · launch sequence step 7
Why: «how was the shift for you?» after every shift; each person's answers form their chain (Technology 213, essay /essays/living-blockchain). Critical path for the January proof.

**Copy this into Lovable, verbatim:**

Please apply this change from the repo, exactly as written. It is additive: one new table, nothing else touched, no edge functions, no changes to existing tables or code.
1. Run migration supabase/migrations/20261218090000_shift_tellings.sql. It creates `public.shift_tellings` (user_id as plain uuid with no foreign key to auth.users, etalon_id, shift_ref, telling, optional before_note, did_after, share_with_author), two indexes, row level security with three policies (insert own, select own, update own), and a trigger that blocks rewriting a telling once written (only did_after and share_with_author may change).
2. Regenerate the Supabase TypeScript types so `shift_tellings` appears in src/integrations/supabase/types.ts, and commit that file.
3. Do not add any UI. The front end is built separately in the repo.

**Verifying it worked:**
- The table `shift_tellings` exists with RLS enabled and 3 policies.
- `src/integrations/supabase/types.ts` on main contains `shift_tellings`.
- Then Evolver wires the question into the end of mini-trainings (MicroModulePage) and checks a logged-in test telling lands as one row.

---

*Previously pending, now deployed (2026-07-30 late): batch #7 — user_id
link migration + select-own policy, save-quiz-result (user_id + one-row
update branch), get-quiz-result (owned flag), claim-quiz-result (new,
auth-gated), and the save_read outgoing email on save-quiz-email.
Confirmed live: get-quiz-result returns `owned` in production.*

*Previously pending, now deployed (2026-07-30): batch #3 — Sergey Jay
Makarov's testimonial quote restored (Sandra's untouched), `means` column
added to `transition_quiz_results`, `save-quiz-result` redeployed with
means support.*

*Previously pending, now deployed (2026-07-29): batch #1 (quiz_email_signups
table, save-quiz-email, quiz-results-export + token) and batch #2
(recognition_delta migration, save-quiz-result redeploy, get-quiz-result),
plus the scaling value added to the uniqueness_category constraint.*
