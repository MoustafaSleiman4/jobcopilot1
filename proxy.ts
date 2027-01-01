import { createServerClient } from "@supabase/ssr";
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { siteFromHost } from "./lib/site/config";

const handleI18nRouting = createMiddleware(routing);

/**
 * This project's proxy.ts is Next 16's replacement for middleware.ts — it
 * previously only handled next-intl locale routing. That was the real cause
 * of users getting silently logged out while clicking around the app:
 * Supabase's session access token is short-lived and needs to be refreshed
 * on every request via the SSR client's cookie handlers, which normally
 * happens in middleware. Without that refresh here, the token would expire
 * mid-session and dashboard/layout.tsx's `getUser()` check would start
 * returning null, bouncing the user to /login even though they never
 * explicitly signed out. This now refreshes the Supabase session (re-issuing
 * cookies onto the response) in the same pass as the i18n routing.
 */
export async function proxy(request: NextRequest) {
  // Search engines still know old addresses without a language, like /jobs/oman.
  // They send no language of their own, so they get one permanent answer and can
  // move what they know to the real page. Visitors keep language detection.
  const { pathname } = request.nextUrl;
  if (/^\/(jobs|guides|pricing|help|signup)(\/|$)/.test(pathname) && !request.headers.get("accept-language") && !request.cookies.has("NEXT_LOCALE")) {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}${pathname}`;
    return NextResponse.redirect(url, 308);
  }

  // The same for StatewiseJobs' bare address, the one most links to it use. The
  // usual answer there is a temporary redirect, which passes less on.
  if (pathname === "/" && !request.headers.get("accept-language") && !request.cookies.has("NEXT_LOCALE") &&
    siteFromHost(request.headers.get("x-forwarded-host") ?? request.headers.get("host")).id === "usa") {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}`;
    return NextResponse.redirect(url, 308);
  }

  const response = handleI18nRouting(request);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Only visitors with a Supabase session cookie have anything to refresh.
  // Everyone else, search crawlers included, skips the auth work entirely.
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-"));

  if (url && anonKey && hasSession) {
    const supabase = createServerClient(url, anonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    });

    // Touching auth here is what actually refreshes an expiring session and
    // re-sets the cookies onto `response` — do not remove even though the
    // returned user isn't used directly.
    await supabase.auth.getUser();
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
