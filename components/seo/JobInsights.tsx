import { Link } from "@/i18n/navigation";
import type { JobInsights as Insights } from "@/lib/seo/liveJobs";
import { seoFor } from "@/lib/seo/forSite";
import { SITES } from "@/lib/site/config";
import type { SeoLocale } from "@/lib/seo/site";

const T = {
  en: {
    title: (c: string, p?: string) => `Who is hiring for ${c} jobs${p ? ` in ${p}` : ""}`,
    employers: "Most openings by employer",
    states: "Most openings by state",
    remote: (r: string, n: string) => `${r} of ${n} openings are remote.`,
    note: (n: string) => `Counted from ${n} openings on employers' own career pages.`,
  },
  ar: {
    title: (c: string, p?: string) => `من يوظّف${p ? ` في ${p}` : ""}: ${c}`,
    employers: "الشركات الأكثر توظيفًا",
    states: "الولايات الأكثر توظيفًا",
    remote: (r: string, n: string) => `${r} من أصل ${n} وظيفة عن بُعد.`,
    note: (n: string) => `محسوبة من ${n} وظيفة في صفحات التوظيف لدى الشركات.`,
  },
};

const row = "flex items-center justify-between gap-3 py-2 text-sm";
const link = "font-medium text-emerald-700 hover:underline";

/** Real counts from today's jobs, so each job page says something only it can say. */
export default function JobInsights({ data, locale, category, categorySlug, place }: {
  data: Insights; locale: SeoLocale; category: string; categorySlug: string; place?: string;
}) {
  const t = T[locale];
  const n = (x: number) => x.toLocaleString("en-US");
  const { getPlace } = seoFor(SITES.usa);
  return (
    <section className="mt-12" aria-labelledby="insights">
      <h2 id="insights" className="text-2xl font-bold text-foreground">{t.title(category, place)}</h2>
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        {data.employers.length > 0 && (
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="text-sm font-bold text-foreground">{t.employers}</h3>
            <ul className="mt-2 divide-y divide-border">
              {data.employers.map((e) => (
                <li key={e.slug} className={row}>
                  <Link href={`/jobs/company/${e.slug}`} className={link}>{e.name}</Link>
                  <span className="text-foreground/60">{n(e.count)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {data.states.length > 0 && (
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="text-sm font-bold text-foreground">{t.states}</h3>
            <ul className="mt-2 divide-y divide-border">
              {data.states.map((s) => (
                <li key={s.slug} className={row}>
                  {/* A state with few of these jobs has no page for them: its own page then. */}
                  <Link href={s.count >= 8 ? `/jobs/${s.slug}/${categorySlug}` : `/jobs/${s.slug}`} className={link}>
                    {getPlace(s.slug)?.name[locale]}
                  </Link>
                  <span className="text-foreground/60">{n(s.count)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-foreground/70">
        {data.remote > 0 && <>{t.remote(n(data.remote), n(data.counted))} </>}
        {t.note(n(data.counted))}
      </p>
    </section>
  );
}
