-- Applied to production on 2026-12-24.
-- 1. Users can edit their own profile but not the paid plan on it.
create or replace function public.guard_profile_plan() returns trigger
language plpgsql set search_path to 'public' as $f$
begin
  if current_user in ('anon','authenticated') then
    if tg_op = 'INSERT' then new.plan := 'free'; else new.plan := old.plan; end if;
  end if;
  return new;
end; $f$;
drop trigger if exists profiles_guard_plan on public.profiles;
create trigger profiles_guard_plan before insert or update on public.profiles
  for each row execute function public.guard_profile_plan();

-- 2. Only the billing webhook (service role) writes subscriptions.
revoke insert, update, delete, truncate on public.subscriptions from anon, authenticated;

-- 3. The campaign log holds member email addresses.
alter table public.campaign_email_log enable row level security;
revoke all on public.campaign_email_log from anon, authenticated;

-- 4. Members read only their own profile row directly. Other people's profiles
--    are served by the API (lib/server/profileReader.ts), which applies
--    show_email / show_phone. Deploy that code BEFORE running this.
drop policy if exists "Authenticated users can read any profile" on public.profiles;
