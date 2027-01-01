import type { Metadata } from "next";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobSearchBox from "@/components/seo/JobSearchBox";
import JobInsights from "@/components/seo/JobInsights";
import JobList from "@/components/seo/JobList";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";
import { MIN_SERVE_JOBS, getCategory, mergedInto } from "@/lib/seo/categories";
import { assertFeedReadable, getIndexableCombos, getIndexableRegionPages, getRegionJobs } from "@/lib/seo/liveJobs";
import { searchPath } from "@/lib/seo/searchJobs";
import type { Site } from "@/lib/site/config";
import { getSite } from "@/lib/site/server";
import { seoFor, tipsFor, withBrand } from "@/lib/seo/forSite";
import { type SeoLocale, buildPageMetadata, isSeoLocale, lastChanged, monthYear } from "@/lib/seo/site";

type Params = { locale: string; category: string };

const T = {
  en: {
    title: (c: string, n: number, when: string) => `${c} Jobs in the Gulf – ${n} Vacancies (${when})`,
    h1: (c: string) => `${c} jobs in the Gulf & Middle East`,
    desc: (c: string, n: number) =>
      `Browse ${n} current ${c} openings across Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and Lebanon, then build an ATS-ready CV on GulfJobCopilot.`,
    open: (n: number) => `${n} open roles right now`,
    latest: "Latest openings",
    tips: (c: string) => `Tips for applying to ${c} roles`,
    byPlace: (c: string) => `${c} jobs by location`,
    others: "More ways to search",
    cta: "Create a free account to see matches and build your CV",
    free: "Browsing and building your resume are free. Applying through GulfJobCopilot is part of Pro.",
  },
  ar: {
    title: (c: string, n: number, when: string) => `وظائف ${c} في الخليج – ${n} وظيفة شاغرة (${when})`,
    h1: (c: string) => `وظائف ${c} في الخليج والشرق الأوسط`,
    desc: (c: string, n: number) =>
      `تصفّح ${n} وظيفة حالية في ${c} في السعودية والإمارات وقطر والكويت والبحرين وعُمان ومصر والأردن ولبنان، ثم أنشئ سيرة ذاتية متوافقة مع أنظمة التتبع عبر GulfJobCopilot.`,
    open: (n: number) => `${n} وظيفة متاحة الآن`,
    latest: "أحدث الوظائف",
    tips: (c: string) => `نصائح للتقديم على وظائف ${c}`,
    byPlace: (c: string) => `وظائف ${c} حسب المكان`,
    others: "طرق أخرى للبحث",
    cta: "أنشئ حسابًا مجانيًا لترى الوظائف المطابقة وتبني سيرتك الذاتية",
    free: "التصفح وإنشاء السيرة الذاتية مجانيان. أما التقديم عبر GulfJobCopilot فيتبع الاشتراك المميز (Pro).",
  },
} as const;

const T_USA = {
  en: {
    title: (c: string, n: number, when: string) => `${c} Jobs in the USA – ${n} Open Roles (${when})`,
    h1: (c: string) => `${c} jobs in the United States`,
    desc: (c: string, n: number) =>
      `Browse ${n} current ${c} openings across the United States by state and city, then build an ATS-ready resume on GulfJobCopilot.`,
  },
  ar: {
    title: (c: string, n: number, when: string) => `وظائف ${c} في أمريكا – ${n} وظيفة شاغرة (${when})`,
    h1: (c: string) => `وظائف ${c} في الولايات المتحدة`,
    desc: (c: string, n: number) =>
      `تصفّح ${n} وظيفة حالية في ${c} في أنحاء الولايات المتحدة حسب الولاية والمدينة، ثم أنشئ سيرة ذاتية متوافقة مع أنظمة التتبع عبر GulfJobCopilot.`,
  },
};

function copyFor(site: Site, locale: SeoLocale) {
  return withBrand(site.id === "usa" ? { ...T[locale], ...T_USA[locale] } : T[locale], site);
}

async function load(params: Promise<Params>) {
  const { locale, category } = await params;
  const site = await getSite();
  const cat = getCategory(category, site.id);
  if (!cat || !isSeoLocale(locale)) return null;
  const merged = mergedInto(site.id, cat.slug);
  if (merged) permanentRedirect(`/${locale}/jobs/all/${merged}`);
  await assertFeedReadable(site.id);
  const region = await getRegionJobs(site.id, category);
  if (!region) return null; // no database configured
  // Temporary redirect, not a 404: see the note in jobs/[slug]/[category].
  if (region.total < MIN_SERVE_JOBS) redirect(`/${locale}/jobs`);
  return { site, locale, cat, region };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { site, locale, cat, region } = data;
  const t = copyFor(site, locale);
  return buildPageMetadata({
    site,
    locale,
    path: `/jobs/all/${cat.slug}`,
    title: t.title(cat.name[locale], region.total, monthYear(locale)),
    description: t.desc(cat.name[locale], region.total),
  });
}

export default async function RegionPage({ params }: { params: Promise<Params> }) {
  const data = await load(params);
  if (!data) notFound();
  const { site, locale, cat, region } = data;
  const t = copyFor(site, locale);
  const { absoluteUrl, guides, ui: allUi } = seoFor(site);
  const ui = allUi[locale];
  const catName = cat.name[locale];

  const [combos, regionPages] = await Promise.all([getIndexableCombos(site.id), getIndexableRegionPages(site.id)]);
  const byPlace = combos.filter((c) => c.category.slug === cat.slug);
  const relatedGuides = guides.filter((g) => g.jobs?.includes(cat.slug));
  const others = regionPages.filter((r) => r.category.slug !== cat.slug);

  const crumbs: Crumb[] = [
    { name: ui.home, href: "/" },
    { name: ui.jobs, href: "/jobs" },
    { name: catName },
  ];
  const path = `/${locale}/jobs/all/${cat.slug}`;

  const jsonLd = [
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
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.h1(catName),
      description: t.desc(catName, region.total),
      url: absoluteUrl(path),
      inLanguage: locale,
      dateModified: lastChanged(region.latestAt),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{t.h1(catName)}</h1>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t.open(region.total)}
          </p>
          {site.id === "usa" && <JobSearchBox locale={locale} className="mt-5" />}
          <p className="mt-5 text-base leading-relaxed text-foreground/80">{cat.blurb[locale]}</p>

          <section className="mt-10" aria-labelledby="latest">
            <h2 id="latest" className="text-2xl font-bold text-foreground">{t.latest}</h2>
            <p className="mt-1 text-xs text-foreground/50">{ui.liveNote}</p>
            <JobList jobs={region.jobs} />
            {site.id === "usa" && region.total > region.jobs.length && cat.titleRe && !/[&-]/.test(cat.name.en) && (
              <p className="mt-4 text-sm">
                <Link href={searchPath({ q: cat.name.en })} rel="nofollow" className="font-semibold text-emerald-700 hover:underline">
                  {locale === "ar" ? "ابحث في كل الوظائف" : "Search more openings"} →
                </Link>
              </p>
            )}
            <div className="mt-5">
              <Link href="/signup" className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">
                {t.cta}
              </Link>
            </div>
            <p className="mt-3 text-xs text-foreground/60">{site.id === "usa" ? ui.freeNote : t.free}</p>
          </section>

          {region.insights && <JobInsights data={region.insights} locale={locale} category={catName} categorySlug={cat.slug} />}

          {byPlace.length > 0 && (
            <nav className="mt-12" aria-labelledby="byplace">
              <h2 id="byplace" className="text-xl font-bold text-foreground">{t.byPlace(catName)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {byPlace.map((c) => (
                  <li key={c.place.slug}>
                    <Link href={`/jobs/${c.place.slug}/${cat.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50">
                      {c.place.name[locale]} ({c.total})
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <section className="mt-12" aria-labelledby="tips">
            <h2 id="tips" className="text-2xl font-bold text-foreground">{t.tips(catName)}</h2>
            <ul className="mt-4 list-disc space-y-3 ps-5 text-base leading-relaxed text-foreground/80">
              {tipsFor(site, cat, locale).map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          {relatedGuides.length > 0 && (
            <nav className="mt-12" aria-labelledby="role-guides">
              <h2 id="role-guides" className="text-xl font-bold text-foreground">{ui.guides}</h2>
              <ul className="mt-3 space-y-2">
                {relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="text-sm font-medium text-emerald-700 hover:underline">
                      {g[locale].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {others.length > 0 && (
            <nav className="mt-12" aria-labelledby="others">
              <h2 id="others" className="text-xl font-bold text-foreground">{t.others}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {others.map((o) => (
                  <li key={o.category.slug}>
                    <Link href={`/jobs/all/${o.category.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100">
                      {o.category.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
