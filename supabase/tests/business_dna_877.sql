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
rollback;
