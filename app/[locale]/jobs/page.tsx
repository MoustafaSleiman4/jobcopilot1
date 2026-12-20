import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { COUNTRIES, citiesOf } from "@/lib/seo/places";
import { getPlaceJobs } from "@/lib/seo/liveJobs";
import { SEO_UI } from "@/lib/seo/ui";
import { absoluteUrl, buildPageMetadata, isSeoLocale } from "@/lib/seo/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSeoLocale(locale)) return {};
  const ui = SEO_UI[locale];
  return buildPageMetadata({
    locale,
    path: "/jobs",
    title: ui.jobsHubTitle,
    description: ui.jobsHubDescription,
  });
}

export default async function JobsHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSeoLocale(locale)) notFound();
  const ui = SEO_UI[locale];

  const counts = await Promise.all(COUNTRIES.map((c) => getPlaceJobs(c.slug, c.terms)));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: ui.jobs, item: absoluteUrl(`/${locale}/jobs`) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: ui.jobsHubH1,
      description: ui.jobsHubDescription,
      url: absoluteUrl(`/${locale}/jobs`),
      inLanguage: locale,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: COUNTRIES.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c[locale].h1,
          url: absoluteUrl(`/${locale}/jobs/${c.slug}`),
        })),
      },
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-6">
          <Breadcrumbs items={[{ name: ui.home, href: "/" }, { name: ui.jobs }]} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{ui.jobsHubH1}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/70">{ui.jobsHubIntro}</p>

          <h2 className="mt-10 text-2xl font-bold text-foreground">{ui.byCountry}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((country, i) => {
              const live = counts[i];
              const cities = citiesOf(country.slug);
              return (
                <li key={country.slug} className="flex flex-col rounded-2xl border border-border bg-surface p-5">
                  <Link href={`/jobs/${country.slug}`} className="text-lg font-bold text-foreground hover:text-emerald-700">
                    {country[locale].h1}
                  </Link>
                  {live && live.total >= 3 && (
                    <p className="mt-1 text-xs font-semibold text-emerald-700">{ui.liveOpenings(live.total)}</p>
                  )}
                  {cities.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                      {cities.map((city) => (
                        <li key={city.slug}>
                          <Link href={`/jobs/${city.slug}`} className="text-foreground/70 hover:text-emerald-700 hover:underline">
                            {city.name[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="mt-10 text-sm text-foreground/70">
            <Link href="/guides" className="font-semibold text-emerald-700 hover:underline">
              {ui.moreGuides} →
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
