import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata, type SeoLocale } from "@/lib/seo/site";
import { getSite } from "@/lib/site/server";
import SignupForm from "@/components/SignupForm";

// See pricing/page.tsx's generateMetadata comment — same fix, applied here
// so the signup page (a page worth ranking for "GulfJobCopilot sign up" /
// "create account" searches) gets its own title/description/canonical
// instead of inheriting the homepage's.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.signup" });
  return buildPageMetadata({
    site: await getSite(),
    locale: locale as SeoLocale,
    path: "/signup",
    title: t("title"),
    description: t("description"),
  });
}

export default function SignupPage() {
  // SignupForm reads the optional ?plan= param (set when arriving from the
  // pricing page's Pro CTA) via useSearchParams, which requires a Suspense
  // boundary in the App Router.
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  );
}
