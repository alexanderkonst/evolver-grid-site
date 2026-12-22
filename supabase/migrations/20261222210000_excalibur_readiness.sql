-- Excalibur readiness: the answers of the rite «Я готов вытащить меч» (roadmap Step 4, 4.1 steps 2–3).
-- One row per player per moon (cycle): the five Business DNA phrases, the four signals as the player
-- sent them, and «Почему ты готов сейчас?». A second press in the same moon edits the same row.
-- Additive; touches no existing table. Delivery to Sasha (email, admin list, «Ответил») is a later issue.
create table if not exists public.excalibur_readiness (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null, -- no FK to auth.users (Lovable rule); RLS ties rows to auth.uid()
  cycle_start timestamptz not null, -- the start of the moon (Intending), from src/modules/equilibrium/phasePlan.ts cycleStartMs
  uniqueness text not null check (char_length(btrim(uniqueness)) between 1 and 2000),
  myth text not null check (char_length(btrim(myth)) between 1 and 2000),
  tribe text not null check (char_length(btrim(tribe)) between 1 and 2000),
  shift text not null check (char_length(btrim(shift)) between 1 and 2000),
  crossing text not null check (char_length(btrim(crossing)) between 1 and 2000),
  -- The four signals as sent, word for word: {"A": "...", "B": "...", "C": "...", "D": "..."}; a signal left empty is absent.
  signals jsonb not null default '{}'::jsonb check (jsonb_typeof(signals) = 'object'),
  why_now text check (why_now is null or char_length(why_now) <= 4000),
  sent_at timestamptz not null default now(),    -- first press in this moon
  updated_at timestamptz not null default now(), -- last edit
  revision integer not null default 1,           -- 1 = first send; +1 for each edit in the same moon
  unique (user_id, cycle_start)
);

create index if not exists excalibur_readiness_user on public.excalibur_readiness (user_id, cycle_start desc);

alter table public.excalibur_readiness enable row level security;

-- Visible only to the player and Sasha (admin, via has_role). No public page, no log.
-- Sasha reads, he does not write here: the answers are the player's own words.
create policy excalibur_readiness_select_own_or_admin on public.excalibur_readiness
  for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'::public.app_role));
create policy excalibur_readiness_insert_own on public.excalibur_readiness
  for insert to authenticated with check (auth.uid() = user_id);
create policy excalibur_readiness_update_own on public.excalibur_readiness
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- No delete policy: a sent readiness stays in the record.

-- An edit changes only the answers. The owner, the moon and the first-sent date stay as written;
-- the revision counts edits so Sasha can be told «обновил ответы» once the delivery issue lands.
create or replace function public.excalibur_readiness_lock() returns trigger
language plpgsql as $$
begin
  if new.user_id is distinct from old.user_id
     or new.cycle_start is distinct from old.cycle_start
     or new.sent_at is distinct from old.sent_at then
    raise exception 'only the answers of a readiness may be edited';
  end if;
  new.updated_at := now();
  new.revision := old.revision + 1;
  return new;
end $$;

drop trigger if exists excalibur_readiness_lock on public.excalibur_readiness;
create trigger excalibur_readiness_lock before update on public.excalibur_readiness
  for each row execute function public.excalibur_readiness_lock();
