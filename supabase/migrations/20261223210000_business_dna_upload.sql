-- A null filename identifies legacy paste-only profiles. Keep frozen runs intact.
alter table public.business_dna_sources
  add column upload_name text,
  drop constraint business_dna_sources_pasted_check,
  add constraint business_dna_sources_pasted_check check (char_length(pasted) between 1 and 20000);
