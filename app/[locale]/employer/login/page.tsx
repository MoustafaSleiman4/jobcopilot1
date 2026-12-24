import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata, type SeoLocale } from "@/lib/seo/site";
import { getSite } from "@/lib/site/server";
import EmployerLoginForm from "@/components/EmployerLoginForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.employerLogin" });
  return buildPageMetadata({
    site: await getSite(),
    locale: locale as SeoLocale,
    path: "/employer/login",
    title: t("title"),
    description: t("description"),
  });
}

export default function EmployerLoginPage() {
  return <EmployerLoginForm />;
}
