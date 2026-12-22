-- Excalibur readiness, delivery and verdict. Roadmap Step 4, 4.1 items 4, 5b, 6 (issue #869).
-- On send the player's answers reach Sasha by email (edge function send-excalibur-readiness); Sasha answers
-- «Да, готов» or «Пока нет» + one optional line (edge function send-excalibur-verdict), the player is emailed
-- and sees the verdict in the game. Additive: new columns on excalibur_readiness, no other table touched.
--
-- Who writes what:
--   the player   the answers only (as before). Never the delivery or verdict columns.
--   the edge functions (service role)   notified_edit_count, player_name, player_lang, the verdict columns.
--   Sasha (admin)   reads every row (existing select policy); his verdict goes through the edge function,
--                   so the player's words are never edited and an email always goes with it.
alter table public.excalibur_readiness
  add column if not exists player_name text not null default '',
  add column if not exists player_lang text not null default 'ru' check (player_lang in ('ru', 'en', 'es')),
  -- null until Sasha's email went out; then the edit_count it covered. edit_count > this = «обновил ответы» is due.
  add column if not exists notified_edit_count integer,
  add column if not exists verdict text check (verdict in ('yes', 'not_yet')),
  add column if not exists verdict_line text not null default '' check (char_length(verdict_line) <= 1000),
  -- the signal Sasha points to on «Пока нет»; the stone highlights it
  add column if not exists verdict_signal text check (verdict_signal in ('A', 'B', 'C', 'D')),
  add column if not exists verdict_at timestamptz,
  add column if not exists verdict_emailed_at timestamptz;

-- «Да» opens the Built | PMF container for good: the player looks it up across moons.
create index if not exists excalibur_readiness_verdict on public.excalibur_readiness (user_id) where verdict is not null;

-- A new row cannot carry a verdict or a delivery mark: those come only from the edge functions.
drop policy if exists excalibur_readiness_insert_own on public.excalibur_readiness;
create policy excalibur_readiness_insert_own on public.excalibur_readiness
  for insert to authenticated with check (
    auth.uid() = user_id
    and verdict is null and verdict_signal is null and verdict_at is null and verdict_emailed_at is null
    and verdict_line = '' and notified_edit_count is null and player_name = '' and player_lang = 'ru'
  );

-- The lock: owner, moon and first-sent date stay as written; the answers are counted and dated by the database;
-- the delivery and verdict columns move only by the service role, and without counting as an edit; once Sasha
-- has answered, the answers stay as he read them (a new try is a new moon, a new row).
create or replace function public.excalibur_readiness_lock() returns trigger
language plpgsql as $$
declare
  is_service boolean := coalesce(auth.role(), '') = 'service_role';
  answers_same boolean;
begin
  if new.user_id is distinct from old.user_id
     or new.cycle_start is distinct from old.cycle_start
     or new.created_at is distinct from old.created_at then
    raise exception 'only the answers of a readiness may be edited';
  end if;

  if (new.player_name, new.player_lang, new.notified_edit_count, new.verdict, new.verdict_line,
      new.verdict_signal, new.verdict_at, new.verdict_emailed_at)
     is distinct from
     (old.player_name, old.player_lang, old.notified_edit_count, old.verdict, old.verdict_line,
      old.verdict_signal, old.verdict_at, old.verdict_emailed_at)
     and not is_service then
    raise exception 'the delivery and the verdict are not the player''s to write';
  end if;

  answers_same := (new.uniqueness, new.myth, new.tribe, new.shift, new.crossing,
                   new.signal_a, new.signal_b, new.signal_c, new.signal_d, new.why_now)
                  is not distinct from
                  (old.uniqueness, old.myth, old.tribe, old.shift, old.crossing,
                   old.signal_a, old.signal_b, old.signal_c, old.signal_d, old.why_now);

  -- a delivery mark or a verdict is not an edit of the answers
  if is_service and answers_same then
    new.edit_count := old.edit_count;
    new.updated_at := old.updated_at;
    return new;
  end if;

  if old.verdict is not null then
    raise exception 'a readiness Sasha has answered stays as he read it';
  end if;

  new.edit_count := old.edit_count + 1;
  new.updated_at := now();
  return new;
end $$;
