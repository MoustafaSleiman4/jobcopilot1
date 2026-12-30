import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobList from "@/components/seo/JobList";
import JobSearchBox from "@/components/seo/JobSearchBox";
import { getSite } from "@/lib/site/server";
import { getIndexableRegionPages } from "@/lib/seo/liveJobs";
import { parseSearch, searchJobs, searchPath, type JobSearch } from "@/lib/seo/searchJobs";
import { buildPageMetadata, isSeoLocale } from "@/lib/seo/site";

// The search results of AmericaJobCopilot. Kept out of search engines: the same
// jobs are on the state, city and field pages, which are made for them.

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

const T = {
  en: {
    metaTitle: "Search Jobs in the USA",
    metaDescription: "Search live job openings across the United States by title, company, city or state.",
    heading: (q: string, l: string) => `${q ? `Jobs matching “${q}”` : "Jobs"} in ${l || "the USA"}`,
    found: (n: number) => (n === 1 ? "1 job found" : `${n.toLocaleString("en-US")} jobs found`),
    remote: "Remote only",
    none: "No jobs match this search",
    noneTips: "Try a shorter job title, check the spelling, or search the whole country by leaving the place empty.",
    everywhere: "Search the whole USA",
    popular: "Popular searches",
    jobs: (name: string) => `${name} jobs`,
    prev: "Previous",
    next: "Next",
    page: (a: number, b: number) => `Page ${a} of ${b}`,
    ctaTitle: "Found something you like?",
    ctaBody: "Create a free account to build your resume with AI, save jobs and keep track of where you applied.",
    cta: "Create free account",
  },
  ar: {
    metaTitle: "ابحث عن وظائف في أمريكا",
    metaDescription: "ابحث في الوظائف المتاحة الآن في الولايات المتحدة حسب المسمى أو الشركة أو المدينة أو الولاية.",
    heading: (q: string, l: string) => `${q ? `وظائف مطابقة لـ «${q}»` : "الوظائف"} في ${l || "أمريكا"}`,
    found: (n: number) => `عدد الوظائف: ${n.toLocaleString("en-US")}`,
    remote: "عن بُعد فقط",
    none: "لا توجد وظائف مطابقة",
    noneTips: "جرّب مسمى أقصر، أو تأكد من الكتابة، أو اترك خانة المكان فارغة للبحث في كل الولايات. العناوين بالإنجليزية.",
    everywhere: "ابحث في كل الولايات",
    popular: "عمليات بحث شائعة",
    jobs: (name: string) => `وظائف ${name}`,
    prev: "السابق",
    next: "التالي",
    page: (a: number, b: number) => `صفحة ${a} من ${b}`,
    ctaTitle: "وجدت وظيفة تناسبك؟",
    ctaBody: "أنشئ حسابًا مجانيًا لإعداد سيرتك الذاتية بالذكاء الاصطناعي وحفظ الوظائف ومتابعة طلباتك.",
    cta: "أنشئ حسابًا مجانيًا",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const site = await getSite();
  if (!isSeoLocale(locale) || site.id !== "usa") return {};
  return {
    ...buildPageMetadata({ site, locale, path: "/jobs/search", title: T[locale].metaTitle, description: T[locale].metaDescription }),
    robots: { index: false, follow: true },
  };
}

export default async function JobSearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const site = await getSite();
  if (!isSeoLocale(locale) || site.id !== "usa") notFound();
  const t = T[locale];
  const search = parseSearch(await searchParams);
  const [result, popular] = await Promise.all([searchJobs(site.id, search), getIndexableRegionPages(site.id)]);
  const link = (change: Partial<JobSearch>) => searchPath({ ...search, page: 1, ...change });
  const pill = "rounded-full border px-4 py-2 text-sm font-semibold transition-colors";
  const off = "border-border bg-surface text-foreground/80 hover:bg-emerald-50";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <JobSearchBox locale={locale} q={search.q} location={search.location} remote={search.remote} />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h1 dir="auto" className="break-words text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{t.heading(search.q, search.location)}</h1>
              <p className="mt-1 text-sm text-foreground/60" role="status">{t.found(result.total)}</p>
            </div>
            <Link
              href={link({ remote: !search.remote })}
              rel="nofollow"
              aria-current={search.remote ? "true" : undefined}
              className={`${pill} ${search.remote ? "border-emerald-600 bg-emerald-600 text-white" : off}`}
            >
              {t.remote}{search.remote ? " ✕" : ""}
            </Link>
          </div>

          {result.jobs.length > 0 ? (
            <>
              <JobList jobs={result.jobs} />
              {result.pages > 1 && (
                <nav className="mt-5 flex items-center justify-between gap-3" aria-label={t.page(search.page, result.pages)}>
                  {search.page > 1 ? <Link rel="nofollow prev" href={link({ page: search.page - 1 })} className={`${pill} ${off}`}>{t.prev}</Link> : <span />}
                  <span className="text-sm text-foreground/60">{t.page(search.page, result.pages)}</span>
                  {search.page < result.pages ? <Link rel="nofollow next" href={link({ page: search.page + 1 })} className={`${pill} ${off}`}>{t.next}</Link> : <span />}
                </nav>
              )}
            </>
          ) : (
            <div className="mt-4 rounded-2xl border border-border bg-surface p-6">
              <p className="font-semibold text-foreground">{t.none}</p>
              <p className="mt-1 text-sm text-foreground/70">{t.noneTips}</p>
              {(search.location || search.remote) && (
                <Link rel="nofollow" href={link({ location: "", remote: false })} className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline">{t.everywhere}</Link>
              )}
            </div>
          )}

          <section className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
            <h2 className="text-lg font-bold text-foreground">{t.ctaTitle}</h2>
            <p className="mt-1 text-sm leading-relaxed text-foreground/80">{t.ctaBody}</p>
            <Link href="/signup" className="mt-4 inline-block rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">{t.cta}</Link>
          </section>

          {popular.length > 0 && (
            <nav className="mt-8" aria-labelledby="popular">
              <h2 id="popular" className="text-lg font-bold text-foreground">{t.popular}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {popular.slice(0, 14).map((p) => (
                  <li key={p.category.slug}>
                    <Link href={`/jobs/all/${p.category.slug}`} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50">{t.jobs(p.category.name[locale])}</Link>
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
