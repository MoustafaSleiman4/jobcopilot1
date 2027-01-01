import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";
import JobList from "@/components/seo/JobList";
import JsonLd from "@/components/seo/JsonLd";
import { getSite } from "@/lib/site/server";
import { seoFor } from "@/lib/seo/forSite";
import { MIN_SERVE_JOBS } from "@/lib/seo/categories";
import { assertFeedReadable, getEmployerJobs } from "@/lib/seo/liveJobs";
import { buildPageMetadata, isSeoLocale, lastChanged, monthYear } from "@/lib/seo/site";

// "SpaceX jobs": every open role of one employer, with where and in what.

type Params = { locale: string; company: string };
type Search = { page?: string | string[] };

// The list goes on over numbered pages, so every job has a link Google can follow.
const PER_PAGE = 60;

const T = {
  en: {
    title: (c: string, n: number, when: string) => `${c} Jobs – ${n} Open Roles (${when})`,
    h1: (c: string) => `Jobs at ${c}`,
    desc: (c: string, n: number, where: string) => `${n} open jobs at ${c}${where ? ` in ${where}` : ""}. Read the full descriptions for free, updated daily.`,
    open: (n: number) => `${n} open roles right now`,
    intro: (c: string, n: number, where: string, fields: string) =>
      `${c} has ${n} open roles in our feed${where ? `, most of them in ${where}` : ""}.${fields ? ` Many are in ${fields}.` : ""} The list comes from the company's own job board and is checked every day.`,
    where: (c: string) => `Where ${c} is hiring`,
    fields: (c: string) => `Roles at ${c} by field`,
    latest: "Latest openings",
    showing: (from: number, to: number, total: number) => `Jobs ${from} to ${to} of ${total}, newest first.`,
    page: (n: number) => `Page ${n}`,
    pages: "More pages of jobs",
    note: (c: string, site: string) => `${site} is independent and not affiliated with ${c}. Applications are made on the company's own site.`,
    cta: "Match my resume to these jobs",
    all: "All companies",
    and: " and ",
  },
  ar: {
    title: (c: string, n: number, when: string) => `وظائف ${c} – ${n} وظيفة شاغرة (${when})`,
    h1: (c: string) => `وظائف ${c}`,
    desc: (c: string, n: number, where: string) => `${n} وظيفة شاغرة لدى ${c}${where ? ` في ${where}` : ""}. اقرأ الوصف الكامل مجانًا، مع تحديث يومي.`,
    open: (n: number) => `${n} وظيفة متاحة الآن`,
    intro: (c: string, n: number, where: string, fields: string) =>
      `لدى ${c} الآن ${n} وظيفة شاغرة في قاعدتنا${where ? `، معظمها في ${where}` : ""}.${fields ? ` وأكثرها في ${fields}.` : ""} تأتي القائمة من صفحة وظائف الشركة نفسها وتُراجَع يوميًا.`,
    where: (c: string) => `أين توظّف ${c}`,
    fields: (c: string) => `وظائف ${c} حسب المجال`,
    latest: "أحدث الوظائف",
    showing: (from: number, to: number, total: number) => `الوظائف من ${from} إلى ${to} من أصل ${total}، الأحدث أولًا.`,
    page: (n: number) => `صفحة ${n}`,
    pages: "المزيد من صفحات الوظائف",
    note: (c: string, site: string) => `${site} موقع مستقل ولا تربطه علاقة بشركة ${c}. ويتم التقديم على موقع الشركة نفسها.`,
    cta: "طابق سيرتي مع هذه الوظائف",
    all: "كل الشركات",
    and: " و",
  },
};

const pagePath = (slug: string, page: number) => `/jobs/company/${slug}${page > 1 ? `?page=${page}` : ""}`;

async function load(params: Promise<Params>, searchParams: Promise<Search>) {
  const { locale, company } = await params;
  if (!isSeoLocale(locale)) return null;
  const site = await getSite();
  if (site.id !== "usa") return null;
  await assertFeedReadable(site.id);
  const employer = await getEmployerJobs(site.id, company);
  if (!employer) return null;
  // Same rule as the other lists: a page that is nearly empty for now sends visitors on.
  if (employer.jobs.length < MIN_SERVE_JOBS) redirect(`/${locale}/jobs/companies`);
  const pages = Math.ceil(employer.jobs.length / PER_PAGE);
  const asked = (await searchParams).page;
  const page = asked === undefined ? 1 : Number(asked);
  if (!Number.isInteger(page) || page < 1 || page > pages) return null;
  const t = T[locale];
  const topPlaces = employer.places.filter((p) => p.place.kind === "country").slice(0, 2).map((p) => p.place.name[locale]).join(t.and);
  return { site, locale, t, employer, topPlaces, slug: company, total: employer.jobs.length, page, pages };
}

export async function generateMetadata({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<Search> }): Promise<Metadata> {
  const data = await load(params, searchParams);
  if (!data) return {};
  const { site, locale, t, employer, topPlaces, slug, total, page } = data;
  return buildPageMetadata({
    site,
    locale,
    path: pagePath(slug, page),
    title: page > 1 ? `${t.h1(employer.name)} – ${t.page(page)}` : t.title(employer.name, total, monthYear(locale)),
    description: t.desc(employer.name, total, topPlaces),
  });
}

export default async function CompanyPage({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<Search> }) {
  const data = await load(params, searchParams);
  if (!data) notFound();
  const { site, locale, t, employer, topPlaces, slug, total, page, pages } = data;
  const { absoluteUrl, ui: allUi } = seoFor(site);
  const ui = allUi[locale];
  const { name, places, fields, latestAt } = employer;
  const from = (page - 1) * PER_PAGE;
  const listed = employer.jobs.slice(from, from + PER_PAGE);
  const topFields = fields.filter((f) => f.category.industry).slice(0, 2).map((f) => f.category.name[locale]).join(t.and);
  const path = `/${locale}${pagePath(slug, page)}`;
  const crumbs: Crumb[] = [
    { name: ui.home, href: "/" },
    { name: ui.jobs, href: "/jobs" },
    { name: t.all, href: "/jobs/companies" },
    { name },
  ];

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
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: t.h1(name),
            description: t.desc(name, total, topPlaces),
            url: absoluteUrl(path),
            inLanguage: locale,
            dateModified: lastChanged(latestAt),
            about: { "@type": "Organization", name },
          },
        ]}
      />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{t.h1(name)}{page > 1 && ` – ${t.page(page)}`}</h1>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t.open(total)}
          </p>
          {page === 1 && <p className="mt-5 text-base leading-relaxed text-foreground/80">{t.intro(name, total, topPlaces, topFields)}</p>}

          {page === 1 && places.length > 0 && (
            <section className="mt-10" aria-labelledby="where">
              <h2 id="where" className="text-xl font-bold text-foreground">{t.where(name)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {places.slice(0, 16).map((p) => (
                  <li key={p.place.slug}>
                    <Link href={`/jobs/${p.place.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50">
                      {p.place.name[locale]} ({p.total})
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10" aria-labelledby="latest">
            <h2 id="latest" className="text-2xl font-bold text-foreground">{t.latest}</h2>
            {pages > 1 && <p className="mt-1 text-xs text-foreground/50">{t.showing(from + 1, from + listed.length, total)}</p>}
            <JobList jobs={listed} />
            {pages > 1 && (
              <nav className="mt-5 flex flex-wrap gap-2" aria-label={t.pages}>
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
                  n === page ? (
                    <span key={n} aria-current="page" className="flex h-11 min-w-11 items-center justify-center rounded-full bg-emerald-600 px-3 text-sm font-semibold text-white">{n}</span>
                  ) : (
                    <Link key={n} href={pagePath(slug, n)} aria-label={t.page(n)} className="flex h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface px-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">{n}</Link>
                  )
                )}
              </nav>
            )}
            <div className="mt-5">
              <Link href="/signup" className="inline-block rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">
                {t.cta}
              </Link>
            </div>
          </section>

          {page === 1 && fields.length > 0 && (
            <section className="mt-10" aria-labelledby="fields">
              <h2 id="fields" className="text-xl font-bold text-foreground">{t.fields(name)}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {fields.slice(0, 12).map((f) => (
                  <li key={f.category.slug}>
                    <Link href={`/jobs/all/${f.category.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100">
                      {f.category.name[locale]} ({f.total})
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="mt-10 text-xs text-foreground/50">{t.note(name, site.name)}</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
