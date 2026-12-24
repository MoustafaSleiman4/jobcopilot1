import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Reads other members' rows in public.profiles from trusted server code.
 *
 * RLS lets a signed-in user read only their OWN profile row. It used to allow
 * every row, so anyone with an account could query all members' email and
 * phone directly, whatever show_email / show_phone said. Routes that show
 * other people go through here instead, after checking the caller is signed
 * in, and must pass contact fields through visibleContact()
 * (lib/contactVisibility.ts) before returning them.
 */
export function profileReader() {
  return createAdminClient().from("profiles");
}
