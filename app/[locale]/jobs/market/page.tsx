import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";
import { MIN_COMBO_JOBS, getCategory } from "@/lib/seo/categories";
import type { Site } from "@/lib/site/config";
import { getSite } from "@/lib/site/server";
import { seoFor, withBrand } from "@/lib/seo/forSite";
import { getMarketSnapshot } from "@/lib/seo/liveJobs";
import { type SeoLocale, buildPageMetadata, isSeoLocale, monthYear } from "@/lib/seo/site";

type Params = { locale: string };

const fmt = (n: number) => n.toLocaleString("en-US");

const T = {
  en: {
    title: (n: number, when: string) => `Gulf Hiring Snapshot: ${fmt(n)} Open Roles by Country, City & Field (${when})`,
    desc: (n: number) =>
      `A live look at hiring across Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and Lebanon: ${fmt(n)} current openings by country, city, field and employer.`,
    h1: "Gulf & Middle East hiring snapshot",
    intro: (n: number, when: string) =>
      `This page summarises ${fmt(n)} openings currently in the GulfJobCopilot jobs feed, updated ${when}. Counts come from our own feed, which collects roles from job boards and company career pages, so they show where openings are concentrated rather than the whole market.`,
    byCountry: "Openings by country",
    byCity: "Busiest cities",
    byField: "Fields with the most openings",
    byRole: "Most common roles",
    companies: "Employers with the most openings",
    work: (r: number, h: number) =>
      `${fmt(r)} of these roles are remote and ${fmt(h)} are hybrid; the rest are on-site.`,
    method: "How to read this",
    methodBody:
      "A role can be counted in more than one row (for example, a software engineer role appears under both Technology and Engineer). Titles and locations are taken from the original listing. Figures change as jobs are added and expire.",
    cta: "Create a free account to see roles matched to your resume",
    roles: "jobs",
  },
  ar: {
    title: (n: number, when: string) => `لمحة عن التوظيف في الخليج: ${fmt(n)} وظيفة حسب الدولة والمدينة والمجال (${when})`,
    desc: (n: number) =>
      `نظرة حية على التوظيف في السعودية والإمارات وقطر والكويت والبحرين وعُمان ومصر والأردن ولبنان: ${fmt(n)} وظيفة حالية حسب الدولة والمدينة والمجال وصاحب العمل.`,
    h1: "لمحة عن التوظيف في الخليج والشرق الأوسط",
    intro: (n: number, when: string) =>
      `تلخّص هذه الصفحة ${fmt(n)} وظيفة موجودة حاليًا في قاعدة وظائف GulfJobCopilot، محدّثة ${when}. تأتي الأرقام من قاعدتنا التي تجمع الوظائف من مواقع التوظيف وصفحات الشركات، فهي تُظهر أين تتركز الوظائف لا السوق كله.`,
    byCountry: "الوظائف حسب الدولة",
    byCity: "أكثر المدن وظائف",
    byField: "المجالات الأكثر وظائف",
    byRole: "أكثر المسميات شيوعًا",
    companies: "الشركات الأكثر وظائف",
    work: (r: number, h: number) => `${fmt(r)} من هذه الوظائف عن بُعد و${fmt(h)} هجينة، والباقي حضورية.`,
    method: "كيف تقرأ هذه الأرقام",
    methodBody:
      "قد تُحتسب الوظيفة الواحدة في أكثر من صف (فوظيفة مهندس برمجيات تظهر تحت التقنية والمهندس مثلًا). المسميات والمواقع مأخوذة من الإعلان الأصلي. وتتغير الأرقام مع إضافة الوظائف وانتهائها.",
    cta: "أنشئ حسابًا مجانيًا لترى الوظائف المطابقة لسيرتك الذاتية",
    roles: "وظائف",
  },
} as const;

const T_USA = {
  en: {
    title: (n: number, when: string) => `US Hiring Snapshot: ${fmt(n)} Open Roles by State, City & Field (${when})`,
    desc: (n: number) =>
      `A live look at hiring across the United States: ${fmt(n)} current openings by state, city, field and employer.`,
    h1: "US hiring snapshot",
    byCountry: "Openings by state",
  },
  ar: {
    title: (n: number, when: string) => `لمحة عن التوظيف في أمريكا: ${fmt(n)} وظيفة حسب الولاية والمدينة والمجال (${when})`,
    desc: (n: number) =>
      `نظرة حية على التوظيف في الولايات المتحدة: ${fmt(n)} وظيفة حالية حسب الولاية والمدينة والمجال وصاحب العمل.`,
    h1: "لمحة عن التوظيف في الولايات المتحدة",
    byCountry: "الوظائف حسب الولاية",
  },
};

function copyFor(site: Site, locale: SeoLocale) {
  return withBrand(site.id === "usa" ? { ...T[locale], ...T_USA[locale] } : T[locale], site);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSeoLocale(locale)) return {};
  const site = await getSite();
  const snap = await getMarketSnapshot(site.id);
  const t = copyFor(site, locale);
  if (!snap) {
    return buildPageMetadata({ site, locale, path: "/jobs/market", title: t.h1, description: t.desc(0) });
  }
  return buildPageMetadata({
    site,
    locale,
    path: "/jobs/market",
    title: t.title(snap.total, monthYear(locale)),
    description: t.desc(snap.total),
  });
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className="text-2xl font-bold text-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

const rowClass = "flex items-center justify-between gap-3 px-5 py-3 text-sm";

export default async function MarketPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  if (!isSeoLocale(locale)) notFound();
  const site = await getSite();
  const snap = await getMarketSnapshot(site.id);
  if (!snap) notFound();

  const { absoluteUrl, getPlace, ui: allUi } = seoFor(site);
  const t = copyFor(site, locale);
  const ui = allUi[locale];
  const when = monthYear(locale);
  const crumbs: Crumb[] = [
    { name: ui.home, href: "/" },
    { name: ui.jobs, href: "/jobs" },
    { name: t.h1 },
  ];
  const path = `/${locale}/jobs/market`;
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
      "@type": "WebPage",
      name: t.title(snap.total, when),
      description: t.desc(snap.total),
      url: absoluteUrl(path),
      inLanguage: locale,
      dateModified: new Date().toISOString().slice(0, 10),
      isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl(`/${locale}`) },
    },
  ];

  const placeRows = (rows: { slug: string; count: number }[]) =>
    rows
      .map((r) => ({ place: getPlace(r.slug), count: r.count }))
      .filter((r): r is { place: NonNullable<ReturnType<typeof getPlace>>; count: number } => !!r.place);
  const catRows = (rows: { slug: string; count: number }[]) =>
    rows
      .map((r) => ({ cat: getCategory(r.slug, site.id), count: r.count }))
      .filter((r): r is { cat: NonNullable<ReturnType<typeof getCategory>>; count: number } => !!r.cat);

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumbs items={crumbs} />
          <header className="mt-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{t.h1}</h1>
            <p className="mt-2 text-xs text-foreground/50">{ui.updatedOn(when)}</p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">{t.intro(snap.total, when)}</p>
            <p className="mt-3 text-sm text-foreground/70">{t.work(snap.remote, snap.hybrid)}</p>
          </header>

          <Section id="countries" title={t.byCountry}>
            <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {placeRows(snap.byCountry).map(({ place, count }) => (
                <li key={place.slug} className={rowClass}>
                  <Link href={`/jobs/${place.slug}`} className="font-semibold text-emerald-700 hover:underline">
                    {place[locale].h1}
                  </Link>
                  <span className="text-foreground/60">{fmt(count)}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="cities" title={t.byCity}>
            <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {placeRows(snap.byCity).map(({ place, count }) => (
                <li key={place.slug} className={rowClass}>
                  <Link href={`/jobs/${place.slug}`} className="font-semibold text-emerald-700 hover:underline">
                    {place[locale].h1}
                  </Link>
                  <span className="text-foreground/60">{fmt(count)}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="fields" title={t.byField}>
            <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {catRows(snap.byField).map(({ cat, count }) => (
                <li key={cat.slug} className={rowClass}>
                  {count >= MIN_COMBO_JOBS ? (
                    <Link href={`/jobs/all/${cat.slug}`} className="font-semibold text-emerald-700 hover:underline">
                      {cat.name[locale]}
                    </Link>
                  ) : (
                    <span className="font-semibold text-foreground">{cat.name[locale]}</span>
                  )}
                  <span className="text-foreground/60">{fmt(count)}</span>
                </li>
              ))}
            </ul>
          </Section>

          {snap.byRole.length > 0 && (
            <Section id="roles" title={t.byRole}>
              <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                {catRows(snap.byRole).map(({ cat, count }) => (
                  <li key={cat.slug} className={rowClass}>
                    {count >= MIN_COMBO_JOBS ? (
                      <Link href={`/jobs/all/${cat.slug}`} className="font-semibold text-emerald-700 hover:underline">
                        {cat.name[locale]}
                      </Link>
                    ) : (
                      <span className="font-semibold text-foreground">{cat.name[locale]}</span>
                    )}
                    <span className="text-foreground/60">{fmt(count)}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {snap.companies.length > 0 && (
            <Section id="employers" title={t.companies}>
              <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                {snap.companies.map((c) => (
                  <li key={c.name} className={rowClass}>
                    <span dir="auto" className="font-semibold text-foreground">
                      {c.name}
                    </span>
                    <span className="text-foreground/60">{fmt(c.count)}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="method" title={t.method}>
            <p className="mt-3 text-sm leading-relaxed text-foreground/70">{t.methodBody}</p>
          </Section>

          <section className="mt-14 rounded-2xl bg-emerald-600 px-6 py-10 text-center text-white">
            <Link
              href="/signup"
              className="inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              {t.cta}
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
