-- Run after the migrations with psql -v ON_ERROR_STOP=1.
begin;
do $$
declare
  m date := date '2999-01-01';
begin
  assert public.dna_budget(m,1,0.8) = '{"blocked":false,"notify":false}'::jsonb;
  -- Another founder cannot reserve more than remains.
  assert public.dna_budget(m,1,0.3) = '{"blocked":true,"notify":true}'::jsonb;
  assert public.dna_budget(m,1,0.3) = '{"blocked":true,"notify":false}'::jsonb;
  -- Settle the first call at 0.6 and reserve the remaining 0.4.
  assert public.dna_budget(m,1,0.4,-0.2) = '{"blocked":false,"notify":false}'::jsonb;
  assert public.dna_budget(m,1,0) = '{"blocked":true,"notify":false}'::jsonb;
  assert public.dna_budget(date '2999-02-01',1,0) = '{"blocked":false,"notify":false}'::jsonb;
end $$;

do $$
declare
  run_id uuid;
  m date := date '2999-03-01';
begin
  -- Unknown provider usage settles with zero adjustment, retaining the entire hold.
  perform public.dna_budget(m,1,0.8);
  perform public.dna_budget(m,1,0,0);
  assert (select spent = 0.8 from public.business_dna_budget where month=m);
  assert (public.dna_budget(m,1,0.21)->>'blocked')::boolean;

  insert into public.business_dna_runs(user_id,cycle_start,model_a,model_b,status,lease_until)
    values(gen_random_uuid(),now(),'test','test','sending',now()-interval '1 minute')
    returning id into run_id;
  update public.business_dna_runs set lease_until=now()+interval '2 minutes'
    where id=run_id and status='sending' and (lease_until is null or lease_until <= now());
  assert found;
  -- Neither a simultaneous retry nor the interrupted worker can take back this claim.
  update public.business_dna_runs set status='ready'
    where id=run_id and status='sending' and (lease_until is null or lease_until <= now());
  assert not found;
  update public.business_dna_runs set status='ready'
    where id=run_id and status='sending' and lease_until=now()-interval '1 minute';
  assert not found;
  update public.business_dna_runs set status='sent', lease_until=null
    where id=run_id and status='sending' and lease_until=now()+interval '2 minutes';
  assert found;
  assert not exists (select from public.business_dna_runs where id=run_id and status in ('ready','sending'));
end $$;
rollback;
