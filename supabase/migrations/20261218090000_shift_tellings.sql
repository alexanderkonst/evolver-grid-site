-- Shift tellings: «how was the shift for you?» after every shift (Technology 213, the living blockchain).
-- One row per telling. Each person's rows, in time order, are their chain. Additive; touches no existing table.
create table if not exists public.shift_tellings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid not null, -- no FK to auth.users (Lovable rule); RLS ties rows to auth.uid()
  etalon_id text not null,          -- id from /etalons.json, e.g. "course-as-app"; "unknown" if none
  shift_ref text not null,          -- where it happened: route or module id, e.g. "/mini/clarity"
  telling text not null check (char_length(telling) between 1 and 4000),
  before_note text check (before_note is null or char_length(before_note) <= 2000), -- optional: where they were before
  did_after text check (did_after is null or char_length(did_after) <= 2000),       -- optional, later: what they did after
  share_with_author boolean not null default false -- consent: the etalon's author may read this telling
);

create index if not exists shift_tellings_user_time on public.shift_tellings (user_id, created_at);
create index if not exists shift_tellings_etalon on public.shift_tellings (etalon_id);

alter table public.shift_tellings enable row level security;

-- A person writes and reads only their own chain. No update of `telling` (a block is not rewritten);
-- they may add `did_after` later. Nobody else reads it (service role only), until author access is designed.
create policy shift_tellings_insert_own on public.shift_tellings
  for insert to authenticated with check (auth.uid() = user_id);
create policy shift_tellings_select_own on public.shift_tellings
  for select to authenticated using (auth.uid() = user_id);
create policy shift_tellings_update_after_own on public.shift_tellings
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Blocks stay as written: only did_after and share_with_author may change.
create or replace function public.shift_tellings_lock_block() returns trigger
language plpgsql as $$
begin
  if new.telling is distinct from old.telling
     or new.etalon_id is distinct from old.etalon_id
     or new.shift_ref is distinct from old.shift_ref
     or new.created_at is distinct from old.created_at
     or new.user_id is distinct from old.user_id
     or new.before_note is distinct from old.before_note then
    raise exception 'a telling is not rewritten; add did_after instead';
  end if;
  return new;
end $$;

drop trigger if exists shift_tellings_lock on public.shift_tellings;
create trigger shift_tellings_lock before update on public.shift_tellings
  for each row execute function public.shift_tellings_lock_block();
