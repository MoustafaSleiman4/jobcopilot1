-- The job pages and the sitemap read the feed newest first, page by page.
create index if not exists retrieved_jobs_site_created_idx
  on public.retrieved_jobs (site, created_at desc, id);
