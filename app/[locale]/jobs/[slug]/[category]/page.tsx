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
import { getSite } from "@/lib/site/server";
import { seoFor, tipsFor, withBrand } from "@/lib/seo/forSite";
import { MIN_SERVE_JOBS, getCategory, mergedInto } from "@/lib/seo/categories";
import { assertFeedReadable, getComboJobs, getIndexableCombos } from "@/lib/seo/liveJobs";
import { searchPath } from "@/lib/seo/searchJobs";
import { buildPageMetadata, isSeoLocale, lastChanged, monthYear } from "@/lib/seo/site";

type Params = { locale: string; slug: string; category: string };

const T = {
  en: {
    title: (c: string, p: string, n: number, when: string, usa: boolean) => `${c} Jobs in ${p} – ${n} ${usa ? "Open Roles" : "Vacancies"} (${when})`,
    h1: (c: string, p: string) => `${c} jobs in ${p}`,
    desc: (c: string, p: string, n: number) =>
      `Browse ${n} current ${c} openings in ${p} on GulfJobCopilot, then build an ATS-ready CV and get matched to roles that fit.`,
    open: (n: number) => `${n} open roles right now`,
    latest: "Latest openings",
    tips: (c: string) => `Tips for applying to ${c} roles`,
    otherFields: (p: string) => `Other fields hiring in ${p}`,
    otherPlaces: (c: string) => `${c} jobs in other places`,
    all: (p: string) => `All jobs in ${p}`,
    cta: "Create a free account to see matches and build your CV",
    free: "Browsing and building your resume are free. Applying through GulfJobCopilot is part of Pro.",
  },
  ar: {
    title: (c: string, p: string, n: number, when: string, _usa: boolean) => `وظائف ${c} في ${p} – ${n} وظيفة شاغرة (${when})`,
    h1: (c: string, p: string) => `وظائف ${c} في ${p}`,
    desc: (c: string, p: string, n: number) =>
      `تصفّح ${n} وظيفة حالية في ${c} في ${p} عبر GulfJobCopilot، ثم أنشئ سيرة ذاتية متوافقة مع أنظمة التتبع واحصل على وظائف تناسبك.`,
    open: (n: number) => `${n} وظيفة متاحة الآن`,
    latest: "أحدث الوظائف",
    tips: (c: string) => `نصائح للتقديم على وظائف ${c}`,
    otherFields: (p: string) => `مجالات أخرى تُوظّف في ${p}`,
    otherPlaces: (c: string) => `وظائف ${c} في أماكن أخرى`,
    all: (p: string) => `كل الوظائف في ${p}`,
    cta: "أنشئ حسابًا مجانيًا لترى الوظائف المطابقة وتبني سيرتك الذاتية",
    free: "التصفح وإنشاء السيرة الذاتية مجانيان. أما التقديم عبر GulfJobCopilot فيتبع الاشتراك المميز (Pro).",
  },
} as const;

async function load(params: Promise<Params>) {
  const { locale, slug, category } = await params;
  const site = await getSite();
  const place = seoFor(site).getPlace(slug);
  const cat = getCategory(category, site.id);
  if (!place || !cat || !isSeoLocale(locale)) return null;
  const merged = mergedInto(site.id, cat.slug);
  if (merged) permanentRedirect(`/${locale}/jobs/${place.slug}/${merged}`);
  await assertFeedReadable(site.id);
  const combo = await getComboJobs(site.id, slug, category);
  if (!combo) return null; // no database configured
  // Too few live jobs for a useful page. A temporary redirect to the place page
  // keeps the visitor and tells crawlers the URL is coming back; a 404 here made
  // Google drop pages every time a batch of jobs expired.
  if (combo.total < MIN_SERVE_JOBS) redirect(`/${locale}/jobs/${place.slug}`);
  return { site, locale, place, cat, combo };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { site, locale, place, cat, combo } = data;
  const t = withBrand(T[locale], site);
  return buildPageMetadata({
    site,
    locale,
    path: `/jobs/${place.slug}/${cat.slug}`,
    title: t.title(cat.name[locale], place.name[locale], combo.total, monthYear(locale), site.id === "usa"),
    description: t.desc(cat.name[locale], place.name[locale], combo.total),
  });
}

export default async function ComboPage({ params }: { params: Promise<Params> }) {
  const data = await load(params);
  if (!data) notFound();
  const { site, locale, place, cat, combo } = data;
  const t = withBrand(T[locale], site);
  const { absoluteUrl, getPlace, ui: allUi } = seoFor(site);
  const ui = allUi[locale];
  const placeName = place.name[locale];
  const catName = cat.name[locale];

  const all = await getIndexableCombos(site.id);
  const otherFields = all.filter((c) => c.place.slug === place.slug && c.category.slug !== cat.slug);
  const otherPlaces = all.filter((c) => c.category.slug === cat.slug && c.place.slug !== place.slug).slice(0, 8);

  const parent = place.parent ? getPlace(place.parent) : undefined;
  const crumbs: Crumb[] = [
    { name: ui.home, href: "/" },
    { name: ui.jobs, href: "/jobs" },
    { name: placeName, href: `/jobs/${place.slug}` },
    { name: catName },
  ];
  const path = `/${locale}/jobs/${place.slug}/${cat.slug}`;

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
      name: t.h1(catName, placeName),
      description: t.desc(catName, placeName, combo.total),
      url: absoluteUrl(path),
      inLanguage: locale,
      dateModified: lastChanged(combo.latestAt),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.h1(catName, placeName)}
          </h1>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t.open(combo.total)}
          </p>
          {site.id === "usa" && <JobSearchBox locale={locale} location={place.name.en.replace(/ State$| & .*$/, "")} className="mt-5" />}
          <p className="mt-5 text-base leading-relaxed text-foreground/80">{cat.blurb[locale]}</p>
          {parent && (
            <p className="mt-2 text-sm text-foreground/60">
              <Link href={`/jobs/${place.slug}`} className="font-semibold text-emerald-700 hover:underline">
                {t.all(placeName)}
              </Link>
            </p>
          )}

          <section className="mt-10" aria-labelledby="latest">
            <h2 id="latest" className="text-2xl font-bold text-foreground">{t.latest}</h2>
            <p className="mt-1 text-xs text-foreground/50">{ui.liveNote}</p>
            <JobList jobs={combo.jobs} place={placeName} />
            {site.id === "usa" && combo.total > combo.jobs.length && cat.titleRe && !/[&-]/.test(cat.name.en) && (
              <p className="mt-4 text-sm">
                <Link href={searchPath({ q: cat.name.en, location: place.name.en.replace(/ State$| & .*$/, "") })} rel="nofollow" className="font-semibold text-emerald-700 hover:underline">
                  {locale === "ar" ? "ابحث في كل الوظائف" : "Search more openings"} →
                </Link>
              </p>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/signup" className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">
                {t.cta}
              </Link>
            </div>
            <p className="mt-3 text-xs text-foreground/60">{site.id === "usa" ? ui.freeNote : t.free}</p>
          </section>

          {combo.insights && <JobInsights data={combo.insights} locale={locale} category={catName} categorySlug={cat.slug} place={placeName} />}

          <section className="mt-12" aria-labelledby="tips">
            <h2 id="tips" className="text-2xl font-bold text-foreground">{t.tips(catName)}</h2>
            <ul className="mt-4 list-disc space-y-3 ps-5 text-base leading-relaxed text-foreground/80">
              {tipsFor(site, cat, locale).map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          {otherFields.length > 0 && (
            <nav className="mt-12" aria-labelledby="fields">
              <h2 id="fields" className="text-xl font-bold text-foreground">{t.otherFields(placeName)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {otherFields.map((c) => (
                  <li key={c.category.slug}>
                    <Link href={`/jobs/${place.slug}/${c.category.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100">
                      {c.category.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {otherPlaces.length > 0 && (
            <nav className="mt-10" aria-labelledby="places">
              <h2 id="places" className="text-xl font-bold text-foreground">{t.otherPlaces(catName)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {otherPlaces.map((c) => (
                  <li key={c.place.slug}>
                    <Link href={`/jobs/${c.place.slug}/${cat.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100">
                      {c.place.name[locale]}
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

