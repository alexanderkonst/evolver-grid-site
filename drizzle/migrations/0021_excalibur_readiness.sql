-- Excalibur readiness: «Я готов вытащить меч». Roadmap Step 4, 4.1, the readiness rite (items 1–3, 5, 6).
-- One row per player per moon: five phrases, one per Business DNA artifact (Уникальность, Миф, Племя, Сдвиг,
-- Переход), the four signals as evidence (optional, prefilled from excalibur_signals), and «why now» (optional).
-- Pressing again in the same moon edits the same row (edit_count counts the edits; delivery reads it for «обновил ответы»).
-- `excalibur_signals` stays as it is: it holds one row per signal, not per moon. Additive; touches no existing table.
-- Delivery to Sasha (email, admin list, «Ответил» mark, verdict) is a later issue.
create table if not exists public.excalibur_readiness (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null, -- no FK to auth.users (Lovable rule); RLS ties rows to auth.uid()
  cycle_start timestamptz not null, -- the start of the moon (Equilibrium Intending), computed by the app
  uniqueness text not null check (char_length(btrim(uniqueness)) between 1 and 500),
  myth text not null check (char_length(btrim(myth)) between 1 and 500),
  tribe text not null check (char_length(btrim(tribe)) between 1 and 500),
  shift text not null check (char_length(btrim(shift)) between 1 and 500),
  crossing text not null check (char_length(btrim(crossing)) between 1 and 500),
  signal_a text not null default '' check (char_length(signal_a) <= 4000),
  signal_b text not null default '' check (char_length(signal_b) <= 4000),
  signal_c text not null default '' check (char_length(signal_c) <= 4000),
  signal_d text not null default '' check (char_length(signal_d) <= 4000),
  why_now text not null default '' check (char_length(why_now) <= 2000),
  edit_count integer not null default 0,
  created_at timestamptz not null default now(),  -- when the readiness was first sent this moon
  updated_at timestamptz not null default now(),  -- the last edit
  unique (user_id, cycle_start)
);

create index if not exists excalibur_readiness_user on public.excalibur_readiness (user_id);

alter table public.excalibur_readiness enable row level security;

-- Visible only to the player and Sasha (admin, via has_role). Nobody else reads it; no public page, no log.
-- Sasha reads, he does not write: the answers are the player's own words.
create policy excalibur_readiness_select_own_or_admin on public.excalibur_readiness
  for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'::public.app_role));
create policy excalibur_readiness_insert_own on public.excalibur_readiness
  for insert to authenticated with check (auth.uid() = user_id);
create policy excalibur_readiness_update_own on public.excalibur_readiness
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- No delete policy: a readiness that was sent stays as sent (Sasha may already have read it).

-- The owner, the moon and the first-sent date stay as written; every edit is counted and dated by the database.
create or replace function public.excalibur_readiness_lock() returns trigger
language plpgsql as $$
begin
  if new.user_id is distinct from old.user_id
     or new.cycle_start is distinct from old.cycle_start
     or new.created_at is distinct from old.created_at then
    raise exception 'only the answers of a readiness may be edited';
  end if;
  new.edit_count := old.edit_count + 1;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists excalibur_readiness_lock on public.excalibur_readiness;
create trigger excalibur_readiness_lock before update on public.excalibur_readiness
  for each row execute function public.excalibur_readiness_lock();
