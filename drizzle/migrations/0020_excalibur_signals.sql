-- Excalibur signals: the four signals of "Excalibur pulled" (docs/07-technology/excalibur_technology.md),
-- each logged by the player with its evidence in their own words. Roadmap Step 4, 4.1 «Sword in the stone», step 1.
-- A Моё · B Узнали · C Нужно · D Обмен. One row per player per signal (player, signal, evidence, date).
-- Additive; touches no existing table. Rite, delivery and Sasha's notification are a later issue.
create table if not exists public.excalibur_signals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null, -- no FK to auth.users (Lovable rule); RLS ties rows to auth.uid()
  signal text not null check (signal in ('A', 'B', 'C', 'D')),
  evidence text not null check (char_length(btrim(evidence)) between 1 and 4000),
  logged_at timestamptz not null default now(),   -- the date the signal was first logged
  updated_at timestamptz not null default now(),  -- last time the player edited the evidence
  unique (user_id, signal)
);

create index if not exists excalibur_signals_user on public.excalibur_signals (user_id);

alter table public.excalibur_signals enable row level security;

-- Visible only to the player and Sasha (admin, via has_role). Nobody else reads it; no public page, no log.
-- Sasha reads, he does not write: the evidence is the player's own words.
create policy excalibur_signals_select_own_or_admin on public.excalibur_signals
  for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'::public.app_role));
create policy excalibur_signals_insert_own on public.excalibur_signals
  for insert to authenticated with check (auth.uid() = user_id);
create policy excalibur_signals_update_own on public.excalibur_signals
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- A «no» is not a failure but where the person stands: the player may take a signal back.
create policy excalibur_signals_delete_own on public.excalibur_signals
  for delete to authenticated using (auth.uid() = user_id);

-- Only the evidence and its edit time may change: the signal, the owner and the first-logged date stay as written.
create or replace function public.excalibur_signals_lock() returns trigger
language plpgsql as $$
begin
  if new.user_id is distinct from old.user_id
     or new.signal is distinct from old.signal
     or new.logged_at is distinct from old.logged_at then
    raise exception 'only the evidence of a signal may be edited';
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists excalibur_signals_lock on public.excalibur_signals;
create trigger excalibur_signals_lock before update on public.excalibur_signals
  for each row execute function public.excalibur_signals_lock();
