import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata, type SeoLocale } from "@/lib/seo/site";
import { getSite } from "@/lib/site/server";
import LoginForm from "@/components/LoginForm";

// See pricing/page.tsx's generateMetadata comment for why this is needed on
// every public page: without it, this page inherited the homepage's title
// and canonical unchanged.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.login" });
  return buildPageMetadata({
    site: await getSite(),
    locale: locale as SeoLocale,
    path: "/login",
    title: t("title"),
    description: t("description"),
  });
}

export default function LoginPage() {
  return <LoginForm />;
}
