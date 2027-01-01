import { cookies } from "next/headers";
import { createClient } from "./server";

export type Member = { id: string; plan: "free" | "pro" };

/** The signed-in member, or null. Asks Supabase only when there is a session to check, so guests and crawlers cost nothing. */
export async function getMember(): Promise<Member | null> {
  if (!(await cookies()).getAll().some((c) => c.name.startsWith("sb-"))) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;
    const { data: profile } = await supabase.from("profiles").select("plan").eq("id", data.user.id).maybeSingle();
    return { id: data.user.id, plan: profile?.plan === "pro" ? "pro" : "free" };
  } catch {
    return null;
  }
}
