create table public.chest_keys (
  profile_id uuid primary key references public.game_profiles(id) on delete cascade,
  self smallint not null check (self between 1 and 7),
  ai smallint not null check (ai between 1 and 7),
  answered_at timestamptz not null default now()
);

alter table public.chest_keys enable row level security;
create policy "Players manage their own chest key" on public.chest_keys
  for all to authenticated
  using (exists (
    select 1 from public.game_profiles p
    where p.id = chest_keys.profile_id and p.user_id = (select auth.uid())
  ));
-- FOR ALL also applies USING as WITH CHECK on insert and update.
