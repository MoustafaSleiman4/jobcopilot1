"use client";

import { useEffect, useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, useRouter } from "@/i18n/navigation";
import Logo from "@/components/Logo";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";
import { useAuthUser } from "@/lib/useAuthUser";
import { nextPath } from "@/lib/nextPath";

export default function LoginForm() {
  const t = useTranslations("auth.login");
  const router = useRouter();
  const wanted = nextPath(useSearchParams().get("next"));
  const next = wanted ?? "/dashboard";
  const { user, loading: checkingSession } = useAuthUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Already signed in (e.g. reached /login via an old bookmark, a back
  // button, or a stale link) — skip straight to the dashboard instead of
  // asking them to log in again.
  useEffect(() => {
    if (!checkingSession && user) {
      router.replace(next);
    }
  }, [checkingSession, user, router, next]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  // Signed in already: render nothing while the redirect effect above kicks
  // in, rather than flashing the login form first.
  if (user) return null;

  return (
    <AuthShell>
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm">
        <Link href="/" className="mb-8 flex justify-center lg:hidden">
          <Logo />
        </Link>
        <h1 className="text-center text-2xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-1 text-center text-sm text-foreground/60">{t("subtitle")}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground/80">
              {t("email")}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="mb-1.5 block text-sm font-medium text-foreground/80">
                {t("password")}
              </label>
              <Link
                href="/forgot-password"
                className="mb-1.5 text-sm font-medium text-emerald-600 hover:underline"
              >
                {t("forgotLink")}
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-60"
          >
            {t("submit")}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-foreground/60">
          {t("noAccount")}{" "}
          <Link href={wanted ? `/signup?next=${wanted}` : "/signup"} className="font-semibold text-emerald-600 hover:underline">
            {t("signupLink")}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
