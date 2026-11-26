"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAuthUser } from "@/lib/useAuthUser";
import { getPlanStatus } from "@/lib/planStatus";
import { CreditCard, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const MAX_REASON = 1000;

type Step = "form" | "confirm" | "sent";

/**
 * "Manage subscription" — lets a Pro user ask to unsubscribe. The button does
 * not cancel anything by itself: it emails the site owner the user's details
 * (see app/api/billing/cancel-request/route.ts), who cancels by hand because
 * not every Pro account is paid through Stripe.
 */
export default function SubscriptionPage() {
  const t = useTranslations("dashboard.subscription");
  const tNav = useTranslations("dashboard.nav");
  const locale = useLocale();
  const { user, loading } = useAuthUser();

  const [step, setStep] = useState<Step>("form");
  const [reason, setReason] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendRequest() {
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/billing/cancel-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reason.trim() || null, locale }),
      });
      if (res.status === 429) {
        setError(t("errorTooSoon"));
        return;
      }
      if (!res.ok) throw new Error("request failed");
      setStep("sent");
    } catch {
      setError(t("errorGeneric"));
    } finally {
      setSending(false);
    }
  }

  const header = (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
        <CreditCard size={20} />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-1 text-sm text-foreground/60">{t("subtitle")}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-3xl">
        {header}
        <p className="mt-8 text-sm text-foreground/50">{t("loading")}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl">
        {header}
        <p className="mt-8 rounded-xl border border-dashed border-border p-4 text-sm text-foreground/60">
          {t("signInRequired")}
        </p>
      </div>
    );
  }

  if (user.plan !== "pro") {
    return (
      <div className="max-w-3xl">
        {header}
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-foreground">{t("freeTitle")}</h2>
          <p className="mt-1 text-sm text-foreground/60">{t("freeBody")}</p>
          <Link
            href="/pricing"
            className="mt-5 inline-block rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {t("upgradeCta")}
          </Link>
        </div>
      </div>
    );
  }

  const planStatus = getPlanStatus(user.plan, user.billing);
  const dateFormatter = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" });
  const formatDate = (iso: string | null) => (iso ? dateFormatter.format(new Date(iso)) : "");

  return (
    <div className="max-w-3xl">
      {header}

      <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">{t("accountLabel")}</p>
            <p className="mt-1 truncate text-sm font-semibold text-foreground">{user.fullName || user.email}</p>
            {user.fullName && <p className="truncate text-xs text-foreground/50">{user.email}</p>}
          </div>
          <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-600">
            {tNav("planPro")}
          </span>
        </div>
        {planStatus.kind !== "free" && (
          <p
            className={`mt-3 text-sm ${
              planStatus.kind === "pastDue" ? "font-semibold text-red-600" : "text-foreground/60"
            }`}
          >
            {planStatus.kind === "autoRenewing" && tNav("planRenewsOn", { date: formatDate(planStatus.renewsAt) })}
            {planStatus.kind === "autoRenewingUnknownDate" && tNav("planRenewsAuto")}
            {planStatus.kind === "pastDue" && tNav("planPastDue")}
            {planStatus.kind === "expiring" && tNav("planExpiresOn", { date: formatDate(planStatus.renewsAt) })}
            {planStatus.kind === "indefinite" && tNav("planComplimentary")}
          </p>
        )}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
        {step === "sent" ? (
          <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="mt-0.5 flex-none" size={16} />
            <div>
              <p className="font-semibold">{t("successTitle")}</p>
              <p className="mt-0.5">{t("successBody", { email: user.email ?? "" })}</p>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-base font-semibold text-foreground">{t("cancelTitle")}</h2>
            <p className="mt-1 text-sm text-foreground/60">{t("cancelBody")}</p>

            <label className="mt-5 flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-foreground/80">{t("reasonLabel")}</span>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={MAX_REASON}
                rows={4}
                disabled={sending}
                placeholder={t("reasonPlaceholder")}
                className="resize-y rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
              />
            </label>

            {step === "form" ? (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep("confirm");
                }}
                className="mt-5 rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                {t("unsubscribeButton")}
              </button>
            ) : (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-4">
                <p className="text-sm font-semibold text-red-700">{t("confirmTitle")}</p>
                <p className="mt-1 text-sm text-red-700/80">{t("confirmBody")}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={sendRequest}
                    disabled={sending}
                    className="flex items-center gap-1.5 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {sending && <Loader2 className="animate-spin" size={16} />}
                    {sending ? t("sending") : t("confirmYes")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    disabled={sending}
                    className="rounded-full px-4 py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground disabled:opacity-60"
                  >
                    {t("confirmNo")}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <AlertCircle className="mt-0.5 flex-none" size={16} />
                <span>{error}</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
