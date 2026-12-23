-- Private extension of the profile. Only the edge function writes verified page text.
create table public.business_dna_sources (
  profile_id uuid primary key references public.game_profiles(id) on delete cascade,
  revision uuid not null,
  linkedin text not null,
  page text not null,
  pasted text not null check (char_length(pasted) between 200 and 20000),
  page_text text not null check (char_length(page_text) between 1 and 20000)
);
alter table public.business_dna_sources enable row level security;
revoke all on public.business_dna_sources from anon, authenticated;
grant select, insert, update on public.business_dna_sources to service_role;

-- Freeze inputs across the seven calls and retain the links for review.
alter table public.business_dna_runs
  add column linkedin text,
  add column page text,
  add column pasted text,
  add column page_text text,
  add column sources jsonb;
