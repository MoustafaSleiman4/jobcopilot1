-- Full job texts for AmericaJobCopilot's job pages, for boards whose API has no
-- call for a single job (Ashby). Greenhouse and Lever are read live instead.
-- Rows go away with their job. Server only: RLS on, no policies.
create table if not exists public.job_details (
  apply_url text primary key references public.retrieved_jobs (apply_url) on update cascade on delete cascade,
  html text not null,
  employment_type text,
  salary jsonb
);
alter table public.job_details enable row level security;
revoke all on public.job_details from anon, authenticated;
