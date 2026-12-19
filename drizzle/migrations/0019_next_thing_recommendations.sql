-- My AI: one next thing (issue #739, spec docs/specs/my-ai/one-next-thing.md §7).
-- One row per recommendation offered to a player. A row stays `open` (the card waits) until the player
-- presses Take or Later. Additive; touches no existing table. No score, no comparison between players.
create table if not exists public.next_thing_recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null, -- no FK to auth.users (Lovable rule); RLS ties rows to auth.uid()
  item_id text not null,  -- id in src/data/nextThingCatalog.ts, e.g. "info-S01"
  kind text not null check (kind in ('infographic', 'course', 'practice', 'button', 'person')),
  node text not null,     -- growth-tree node the item moves the player to, e.g. "T3", "B2.1"
  status text not null default 'open' check (status in ('open', 'taken', 'later', 'expired')),
  why_text text check (why_text is null or char_length(why_text) <= 400), -- the model's one sentence, stored once
  offered_at timestamptz not null default now(),
  resolved_at timestamptz
);

GRANT SELECT, INSERT, UPDATE ON public.next_thing_recommendations TO authenticated;
GRANT ALL ON public.next_thing_recommendations TO service_role;

create index if not exists next_thing_recommendations_user_time
  on public.next_thing_recommendations (user_id, offered_at desc);

-- At most one open recommendation per player (the card is one).
create unique index if not exists next_thing_recommendations_one_open
  on public.next_thing_recommendations (user_id) where status = 'open';

alter table public.next_thing_recommendations enable row level security;

create policy next_thing_recommendations_select_own on public.next_thing_recommendations
  for select to authenticated using (auth.uid() = user_id);
create policy next_thing_recommendations_insert_own on public.next_thing_recommendations
  for insert to authenticated with check (auth.uid() = user_id);
create policy next_thing_recommendations_update_own on public.next_thing_recommendations
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);