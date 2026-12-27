import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { getSite } from "@/lib/site/server";
import { seoFor } from "@/lib/seo/forSite";
import { assertFeedReadable, getEmployers } from "@/lib/seo/liveJobs";
import { buildPageMetadata, isSeoLocale, monthYear } from "@/lib/seo/site";

type Params = { locale: string };

const T = {
  en: {
    title: (n: number, when: string) => `${n} US Companies Hiring Now (${when})`,
    h1: "Companies hiring in the USA",
    desc: (n: number, top: string) => `See open jobs at ${n} companies hiring in the United States, including ${top}. Updated daily, free to apply on each company's site.`,
    intro: "Every company here has several open roles on its own job board. Pick one to see where it is hiring, in which fields, and its newest jobs.",
    name: "Companies",
  },
  ar: {
    title: (n: number, when: string) => `${n} شركة توظّف الآن في أمريكا (${when})`,
    h1: "شركات توظّف في أمريكا",
    desc: (n: number, top: string) => `اطّلع على الوظائف الشاغرة لدى ${n} شركة توظّف في الولايات المتحدة، منها ${top}. تُحدَّث يوميًا والتقديم مجاني على موقع كل شركة.`,
    intro: "لكل شركة هنا عدة وظائف شاغرة على صفحة وظائفها. اختر شركة لترى أين توظّف وفي أي مجالات وأحدث وظائفها.",
    name: "الشركات",
  },
};

async function load(params: Promise<Params>) {
  const { locale } = await params;
  if (!isSeoLocale(locale)) return null;
  const site = await getSite();
  await assertFeedReadable(site.id);
  const employers = await getEmployers(site.id);
  if (!employers.length) return null;
  const t = T[locale];
  const top = employers.slice(0, 40).filter((_, i) => i % 13 === 0).slice(0, 3).map((e) => e.name).join(locale === "ar" ? " و" : ", ");
  return { site, locale, t, employers, description: t.desc(employers.length, top) };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { site, locale, t, employers, description } = data;
  return buildPageMetadata({ site, locale, path: "/jobs/companies", title: t.title(employers.length, monthYear(locale)), description });
}

export default async function CompaniesPage({ params }: { params: Promise<Params> }) {
  const data = await load(params);
  if (!data) notFound();
  const { site, locale, t, employers, description } = data;
  const { absoluteUrl, ui: allUi } = seoFor(site);
  const ui = allUi[locale];
  const crumbs: Crumb[] = [{ name: ui.home, href: "/" }, { name: ui.jobs, href: "/jobs" }, { name: t.name }];
  const path = `/${locale}/jobs/companies`;
  const sorted = [...employers].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              item: absoluteUrl(c.href ? `/${locale}${c.href === "/" ? "" : c.href}` : path),
            })),
          },
          { "@context": "https://schema.org", "@type": "CollectionPage", name: t.h1, description, url: absoluteUrl(path), inLanguage: locale },
        ]}
      />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-6">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{t.h1}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">{t.intro}</p>
          <ul className="mt-8 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((e) => (
              <li key={e.slug} className="flex items-baseline justify-between gap-3 border-b border-border py-2 text-sm">
                <Link href={`/jobs/company/${e.slug}`} prefetch={false} className="font-medium text-emerald-700 hover:underline">
                  {e.name}
                </Link>
                <span className="text-xs text-foreground/50">{e.total}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
