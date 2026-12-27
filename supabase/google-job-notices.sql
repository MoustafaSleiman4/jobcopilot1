-- Which job pages Google has been told about, so none is sent twice and closed
-- ones can be taken back. Server only: RLS on, no policies.
create table if not exists public.google_job_notices (
  job_id uuid primary key,
  url text not null,
  sent_at timestamptz not null default now(),
  removed_at timestamptz
);
create index if not exists google_job_notices_open_idx on public.google_job_notices (sent_at) where removed_at is null;
alter table public.google_job_notices enable row level security;
revoke all on public.google_job_notices from anon, authenticated;
