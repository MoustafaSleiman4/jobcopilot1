-- One database, two sites: GulfJobCopilot ('gulf') and AmericaGulfCopilot ('usa').
-- Already applied to production on 2026-12-24 as add_site_flag_for_second_site.

do $$
declare t text;
begin
  foreach t in array array['retrieved_jobs','company_jobs','posts','applications','auto_apply_queue',
                           'auto_apply_preferences','referrals','subscriptions','job_cache_meta'] loop
    execute format('alter table public.%I add column if not exists site text not null default ''gulf'' check (site in (''gulf'',''usa''))', t);
  end loop;
end $$;

-- Which sites a member uses. One login works on both.
alter table public.profiles add column if not exists sites text[] not null default '{gulf}';

-- One refresh clock per site.
alter table public.job_cache_meta drop constraint if exists job_cache_meta_pkey;
alter table public.job_cache_meta add primary key (site);
insert into public.job_cache_meta (site) values ('usa') on conflict do nothing;

-- Separate Auto Apply settings per site.
create unique index if not exists auto_apply_preferences_user_site_key on public.auto_apply_preferences (user_id, site);
alter table public.auto_apply_preferences drop constraint if exists auto_apply_preferences_pkey;
alter table public.auto_apply_preferences add primary key (user_id, site);
-- handle_new_user() also copies the signup's "site" metadata into profiles.sites.
