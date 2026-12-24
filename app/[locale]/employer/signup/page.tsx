import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata, type SeoLocale } from "@/lib/seo/site";
import { getSite } from "@/lib/site/server";
import EmployerSignupForm from "@/components/EmployerSignupForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.employerSignup" });
  return buildPageMetadata({
    site: await getSite(),
    locale: locale as SeoLocale,
    path: "/employer/signup",
    title: t("title"),
    description: t("description"),
  });
}

export default function EmployerSignupPage() {
  return <EmployerSignupForm />;
}
