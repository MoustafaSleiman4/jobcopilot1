import { cookies } from "next/headers";
import { createClient } from "./server";

/** Is this visitor signed in? Asks Supabase only when there is a session to check, so guests and crawlers cost nothing. */
export async function isSignedIn(): Promise<boolean> {
  if (!(await cookies()).getAll().some((c) => c.name.startsWith("sb-"))) return false;
  try {
    const { data } = await (await createClient()).auth.getUser();
    return !!data.user;
  } catch {
    return false;
  }
}
