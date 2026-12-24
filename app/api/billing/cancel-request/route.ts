import { NextResponse } from "next/server";
import { createClient as createServerSupabaseClient } from "@/lib/supabase/server";
import { sendCancellationRequestEmail } from "@/lib/cancellationEmail";
import { getSite } from "@/lib/site/server";
import { SITES, isSiteId } from "@/lib/site/config";

export const runtime = "nodejs";

const MAX_REASON_LENGTH = 1000;
// Best-effort guard against a double-click or someone hammering the button
// and flooding the owner's inbox. It lives in this server instance's memory,
// so on serverless it is only a speed bump, not a hard limit — which is the
// right trade here because the request deliberately writes nothing to the
// database (see below), so there is no row to dedupe against.
const COOLDOWN_MS = 60_000;
const lastRequestAt = new Map<string, number>();

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/**
 * "Unsubscribe from Pro" — the only thing this does is email the site owner
 * everything needed to cancel the subscription by hand. It does NOT change
 * profiles.plan or subscriptions.status: cancellations are processed
 * manually, and the user keeps Pro until the owner does that.
 *
 * Who is cancelling is always taken from the session cookie, never from the
 * request body, so one user can't file a request for someone else.
 */
export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData?.user;
  if (!user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  let body: { reason?: unknown; locale?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    // An empty body is fine — the reason is optional.
  }
  const reason = asString(body.reason)?.slice(0, MAX_REASON_LENGTH) ?? null;
  const pageLocale = asString(body.locale)?.slice(0, 10) ?? null;

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (profile?.plan !== "pro") {
    return NextResponse.json({ error: "You're not on the Pro plan" }, { status: 400 });
  }

  const now = Date.now();
  const previous = lastRequestAt.get(user.id);
  if (previous && now - previous < COOLDOWN_MS) {
    return NextResponse.json({ error: "Request already sent — please wait a minute" }, { status: 429 });
  }

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("site, provider, provider_subscription_id, plan, status, renews_at, created_at")
    .eq("user_id", user.id)
    .maybeSingle();

  const result = await sendCancellationRequestEmail({
    site: isSiteId(subscription?.site) ? SITES[subscription.site] : await getSite(),
    userId: user.id,
    email: user.email ?? null,
    fullName: asString(profile?.full_name),
    phone: asString(profile?.phone) ?? asString(user.phone),
    country: asString(profile?.country),
    jobTitle: asString(profile?.job_title),
    profileLocale: asString(profile?.locale),
    pageLocale,
    plan: asString(profile?.plan),
    signedUpAt: asString(user.created_at),
    lastSignInAt: asString(user.last_sign_in_at),
    subscription: subscription
      ? {
          provider: asString(subscription.provider),
          providerSubscriptionId: asString(subscription.provider_subscription_id),
          plan: asString(subscription.plan),
          status: asString(subscription.status),
          renewsAt: asString(subscription.renews_at),
          createdAt: asString(subscription.created_at),
        }
      : null,
    reason,
    requestedAt: new Date(now).toISOString(),
  });

  if (!result.ok) {
    // Not recorded as sent, so the user can simply try again.
    return NextResponse.json({ error: "Couldn't send your request" }, { status: 502 });
  }

  lastRequestAt.set(user.id, now);
  return NextResponse.json({ ok: true });
}
