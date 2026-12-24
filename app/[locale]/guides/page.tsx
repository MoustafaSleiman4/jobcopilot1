import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { getSite } from "@/lib/site/server";
import { seoFor } from "@/lib/seo/forSite";
import { buildPageMetadata, isSeoLocale } from "@/lib/seo/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSeoLocale(locale)) return {};
  const site = await getSite();
  const ui = seoFor(site).ui[locale];
  return buildPageMetadata({
    site,
    locale,
    path: "/guides",
    title: ui.guidesHubTitle,
    description: ui.guidesHubDescription,
  });
}

export default async function GuidesHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSeoLocale(locale)) notFound();
  const { absoluteUrl, guides, ui: allUi } = seoFor(await getSite());
  const ui = allUi[locale];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: ui.guides, item: absoluteUrl(`/${locale}/guides`) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: ui.guidesHubH1,
      description: ui.guidesHubDescription,
      url: absoluteUrl(`/${locale}/guides`),
      inLanguage: locale,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumbs items={[{ name: ui.home, href: "/" }, { name: ui.guides }]} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{ui.guidesHubH1}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/70">{ui.guidesHubIntro}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug} className="flex flex-col rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-lg font-bold leading-snug text-foreground">
                  <Link href={`/guides/${g.slug}`} className="hover:text-emerald-700">
                    {g[locale].title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">{g[locale].description}</p>
                <Link href={`/guides/${g.slug}`} className="mt-4 text-sm font-semibold text-emerald-700 hover:underline">
                  {ui.readGuide} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
