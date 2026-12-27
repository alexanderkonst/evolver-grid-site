create table public.chest_keys (
  profile_id uuid primary key references public.game_profiles(id) on delete cascade,
  self smallint not null check (self between 1 and 7),
  ai smallint not null check (ai between 1 and 7),
  answered_at timestamptz not null default now()
);

alter table public.chest_keys enable row level security;

-- FOR ALL applies the same ownership check to existing and proposed rows.
create policy chest_key_owner on public.chest_keys for all to authenticated
  using (exists (
    select 1 from public.game_profiles p
    where p.id = chest_keys.profile_id and p.user_id = auth.uid()
  ));
