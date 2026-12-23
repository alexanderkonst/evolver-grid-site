create table public.business_dna_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  cycle_start timestamptz not null,
  readiness_id uuid unique references public.excalibur_readiness(id) on delete cascade,
  status text not null default 'drafting' check(status in ('drafting','ready','sending','sent')),
  artifacts jsonb not null default '[]',
  scores jsonb not null default '[]',
  model_a text not null,
  model_b text not null,
  tokens_in bigint not null default 0,
  tokens_out bigint not null default 0,
  cost_usd numeric not null default 0,
  lease_until timestamptz,
  created_at timestamptz not null default now(),
  sent_at timestamptz,
  door text,
  unique(user_id,cycle_start)
);
alter table public.business_dna_runs enable row level security;
create policy dna_read on public.business_dna_runs for select to authenticated
  using(user_id=auth.uid() or public.has_role(auth.uid(),'admin'::public.app_role));

alter table public.excalibur_readiness add column door text
  check(door in ('fmf','quiz','uniqueness','ai','build','modules') and verdict is not distinct from 'not_yet' or door is null);

create function public.dna_door() returns trigger language plpgsql set search_path=public as $$
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'only the verdict function can set a door';
  end if;
  update business_dna_runs set door=new.door where readiness_id=new.id;
  return new;
end $$;
create trigger dna_door after insert or update of door on public.excalibur_readiness
  for each row when (new.verdict is not null) execute function public.dna_door();

-- Reserve before each provider request, including concurrent founders. An interrupted
-- request keeps its reservation until its cost can be reconciled.
create table public.business_dna_budget (
  month date primary key,
  spent numeric not null default 0,
  notified boolean not null default false
);
alter table public.business_dna_budget enable row level security;

create function public.dna_budget(p_month date,p_cap numeric,p_reserve numeric,p_adjust numeric default 0)
returns jsonb language plpgsql set search_path=public as $$
declare
  total numeric;
  blocked boolean;
  notify_now boolean := false;
begin
  insert into business_dna_budget(month) values(p_month) on conflict do nothing;
  update business_dna_budget set spent=spent+p_adjust where month=p_month returning spent into total;
  blocked := total >= p_cap or total+p_reserve > p_cap;
  if blocked then
    update business_dna_budget set notified=true where month=p_month and not notified;
    notify_now := found;
  else
    update business_dna_budget set spent=spent+p_reserve where month=p_month;
  end if;
  return jsonb_build_object('blocked',blocked,'notify',notify_now);
end $$;
revoke execute on function public.dna_budget(date,numeric,numeric,numeric) from public,anon,authenticated;
grant execute on function public.dna_budget(date,numeric,numeric,numeric) to service_role;

grant select on public.business_dna_runs to authenticated;
grant select,insert,update on public.business_dna_runs,public.business_dna_budget to service_role;
