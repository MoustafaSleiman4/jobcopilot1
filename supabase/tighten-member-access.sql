-- The site's own routes already enforce these rules. This makes the database
-- enforce them too, for someone calling its API directly with their login.

-- Connections: a request starts as pending, and only the person asked can answer it.
drop policy "Users send connection requests" on public.connections;
create policy "Users send connection requests" on public.connections for insert to authenticated
  with check (auth.uid() = requester_id and status = 'pending' and responded_at is null);
drop policy "Users update their own connections" on public.connections;
create policy "Addressees answer pending requests" on public.connections for update to authenticated
  using (auth.uid() = addressee_id and status = 'pending')
  with check (auth.uid() = addressee_id and status in ('accepted', 'declined'));
revoke update on public.connections from anon, authenticated;
grant update (status, responded_at) on public.connections to authenticated;

-- Messages and notifications: the only change allowed is marking them read.
drop policy "Connection parties mark messages read" on public.messages;
create policy "Recipients mark messages read" on public.messages for update to authenticated
  using (sender_id <> auth.uid() and exists (
    select 1 from public.connections c
    where c.id = messages.connection_id and c.status = 'accepted' and auth.uid() in (c.requester_id, c.addressee_id)));
revoke update on public.messages, public.notifications from anon, authenticated;
grant update (read_at) on public.messages to authenticated;
grant update (read_at) on public.notifications to authenticated;

-- Posts and everything on them are for signed-in members, as their names say.
alter policy "Anyone signed in can read posts" on public.posts to authenticated;
alter policy "Anyone signed in can read comments" on public.post_comments to authenticated;
alter policy "Anyone signed in can read post media" on public.post_media to authenticated;
alter policy "Anyone signed in can read reactions" on public.post_reactions to authenticated;
alter policy "Anyone can read hashtags on visible posts" on public.post_hashtags to authenticated;

-- A payment claim can't confirm itself.
alter policy "Users can insert own whish claim" on public.whish_payment_claims to authenticated
  with check (auth.uid() = user_id and status = 'pending' and confirmed_at is null);

-- Visitors who aren't signed in never write, and never need these functions.
revoke insert, update, delete, truncate on all tables in schema public from anon;
revoke truncate on all tables in schema public from authenticated;
revoke execute on function
  public.connection_count(uuid), public.connection_degree(uuid), public.connection_degrees(uuid[]),
  public.mutual_connections(uuid), public.network_member_ids(), public.people_you_may_know(integer),
  public.person_connections(uuid), public.post_impression_count(uuid) from public, anon;
-- Trigger functions still run on their triggers; nobody needs to call them.
revoke execute on function public.fan_out_notification(), public.handle_new_user() from public, anon, authenticated;

alter function public.set_updated_at() set search_path = public;
alter function public.set_auto_apply_preferences_updated_at() set search_path = public;
alter function public.set_applications_updated_at() set search_path = public;
alter function public.log_application_status_change() set search_path = public;
alter function public.set_profile_section_updated_at() set search_path = public;
