import type { Site } from "@/lib/site/config";
const RESEND_API_URL = "https://api.resend.com/emails";

export type CancellationRequestDetails = {
  site: Site;
  userId: string;
  email: string | null;
  fullName: string | null;
  phone: string | null;
  country: string | null;
  jobTitle: string | null;
  profileLocale: string | null;
  pageLocale: string | null;
  plan: string | null;
  signedUpAt: string | null;
  lastSignInAt: string | null;
  subscription: {
    provider: string | null;
    providerSubscriptionId: string | null;
    plan: string | null;
    status: string | null;
    renewsAt: string | null;
    createdAt: string | null;
  } | null;
  reason: string | null;
  requestedAt: string;
};

/**
 * Emails the site owner when a Pro user clicks "Unsubscribe" on
 * /dashboard/subscription (see app/api/billing/cancel-request/route.ts).
 *
 * This is deliberately the ONLY effect of that button — it does not change
 * the user's plan or subscription row. Cancellations are handled by hand
 * (most subscriptions are manual/gift/Whish, and the Stripe webhook doesn't
 * cancel anything automatically), so this email carries everything needed
 * to find the user and do that by hand, including ready-to-run SQL.
 *
 * Unlike sendAdminNotification() in lib/email.ts, this reports success or
 * failure to the caller: the email is the only record of the request, so a
 * silent failure would mean the user thinks they've cancelled and nobody
 * ever finds out.
 *
 * Set in .env.local / Vercel:
 *   RESEND_API_KEY
 *   CANCELLATION_NOTIFICATION_EMAIL - recipient; defaults to
 *                                     moustafa_sleiman@hotmail.com
 *   RESEND_FROM_EMAIL               - sender (must be on a domain verified in Resend)
 */
export async function sendCancellationRequestEmail(
  details: CancellationRequestDetails
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CANCELLATION_NOTIFICATION_EMAIL || "moustafa_sleiman@hotmail.com";
  const from =
    process.env.RESEND_FROM_EMAIL ||
    process.env.RESEND_INVITE_FROM_EMAIL ||
    "GulfJobCopilot <invites@mail.gulfjobcopilot.com>";

  const who = details.fullName || details.email || details.userId;
  const subject = `${details.site.label} Pro cancellation request — ${who}`;

  const sub = details.subscription;
  const rows: [string, string | null][] = [
    ["Site", details.site.name],
    ["Name", details.fullName],
    ["Email", details.email],
    ["Phone", details.phone],
    ["Country", details.country],
    ["Job title", details.jobTitle],
    ["User ID", details.userId],
    ["Profile plan", details.plan],
    ["Subscription provider", sub?.provider ?? null],
    ["Subscription plan", sub?.plan ?? null],
    ["Subscription status", sub?.status ?? null],
    ["Renews / expires", sub?.renewsAt ?? null],
    ["Provider subscription ID", sub?.providerSubscriptionId ?? null],
    ["Subscribed since", sub?.createdAt ?? null],
    ["Signed up", details.signedUpAt],
    ["Last sign-in", details.lastSignInAt],
    ["Profile language", details.profileLocale],
    ["Page language", details.pageLocale],
    ["Requested at (UTC)", details.requestedAt],
  ];

  const sql =
    `update public.profiles set plan = 'free' where id = '${details.userId}';\n` +
    `update public.subscriptions set status = 'cancelled' where user_id = '${details.userId}';`;

  const providerHint =
    sub?.provider === "stripe"
      ? "This user pays through Stripe — cancel the subscription in the Stripe dashboard (search by their email) so they aren't charged again."
      : sub?.provider === "gift"
        ? "This is a gifted subscription — there is no payment to cancel."
        : "This subscription isn't charged automatically (manual / Whish / unknown provider) — there is no card to cancel.";

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#18181b;max-width:640px">
<p style="margin:0 0 12px"><strong>${escapeHtml(who)}</strong> asked to unsubscribe from ${details.site.label} Pro. Nothing has been changed on their account — it's still Pro until you cancel it.</p>
<table style="border-collapse:collapse;width:100%;margin:0 0 16px">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="padding:6px 10px;border:1px solid #e4e4e7;background:#fafafa;white-space:nowrap;vertical-align:top"><strong>${escapeHtml(label)}</strong></td><td style="padding:6px 10px;border:1px solid #e4e4e7;word-break:break-word">${value ? escapeHtml(value) : "—"}</td></tr>`
  )
  .join("\n")}
</table>
<p style="margin:0 0 6px"><strong>Reason given</strong></p>
<p style="margin:0 0 16px;padding:10px 12px;border:1px solid #e4e4e7;border-radius:6px;background:#fafafa;white-space:pre-wrap">${details.reason ? escapeHtml(details.reason) : "No reason given."}</p>
<p style="margin:0 0 6px"><strong>To cancel</strong></p>
<p style="margin:0 0 8px">${escapeHtml(providerHint)}</p>
<p style="margin:0 0 6px">Then downgrade the account in Supabase:</p>
<pre style="margin:0 0 16px;padding:10px 12px;border-radius:6px;background:#18181b;color:#f4f4f5;font-size:12px;white-space:pre-wrap">${escapeHtml(sql)}</pre>
<p style="margin:0;color:#71717a;font-size:12px">Reply to this email to write to the user directly.</p>
</div>`;

  const text = [
    `${who} asked to unsubscribe from ${details.site.label} Pro. Nothing has been changed on their account.`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value || "—"}`),
    "",
    `Reason given: ${details.reason || "No reason given."}`,
    "",
    `To cancel: ${providerHint}`,
    "Then downgrade the account in Supabase:",
    sql,
    "",
    "Reply to this email to write to the user directly.",
  ].join("\n");

  if (!apiKey) {
    console.log(`[email] RESEND_API_KEY not set — would have sent "${subject}" to ${to}`);
    return { ok: false, error: "Email is not configured yet" };
  }

  try {
    const res = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        text,
        // Replying goes straight to the user who asked to cancel.
        ...(details.email ? { reply_to: details.email } : {}),
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[email] Resend cancellation-request error:", res.status, body);
      return { ok: false, error: "Failed to send email" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[email] failed to send cancellation request:", err);
    return { ok: false, error: "Failed to send email" };
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
