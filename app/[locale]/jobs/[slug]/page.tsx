import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobSearchBox from "@/components/seo/JobSearchBox";
import { searchPath } from "@/lib/seo/searchJobs";
import JobList from "@/components/seo/JobList";
import { employerSlug } from "@/lib/seo/jobPath";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";
import { getSite } from "@/lib/site/server";
import { seoFor } from "@/lib/seo/forSite";
import { getEmployers, getPlaceJobs, getIndexableCombos } from "@/lib/seo/liveJobs";
import { buildPageMetadata, isSeoLocale, lastChanged, monthYear } from "@/lib/seo/site";

type Params = { locale: string; slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const site = await getSite();
  const place = seoFor(site).getPlace(slug);
  if (!place || !isSeoLocale(locale)) return {};
  const copy = place[locale];
  const live = await getPlaceJobs(site.id, place.slug, place.terms);
  // With live data the title leads with the exact search phrase plus a real,
  // current count and month; without it, fall back to the static copy.
  if (live && live.total >= 3) {
    const n = live.total.toLocaleString("en-US");
    const when = monthYear(locale);
    const fields = live.industries.slice(0, 3).map((i) => i.name).join(", ");
    const title =
      locale === "ar"
        ? `${copy.h1} – ${n} وظيفة شاغرة (${when})`
        : `${copy.h1} – ${n} ${site.id === "usa" ? "Open Roles" : "Vacancies"} (${when})`;
    const description =
      locale === "ar"
        ? `${n} وظيفة شاغرة في ${place.name.ar} محدّثة ${when}${fields ? ` في مجالات مثل ${fields}` : ""}. تصفّح الوظائف حسب المجال وأعدّ سيرتك الذاتية بالذكاء الاصطناعي.`
        : `${n} ${site.id === "usa" ? "live job openings" : "job vacancies and opportunities"} in ${place.name.en}, updated ${when}${fields ? ` — hiring in ${fields} and more` : ""}. Browse by field, see top employers and build an AI-enhanced resume.`;
    return buildPageMetadata({ site, locale, path: `/jobs/${place.slug}`, title, description });
  }
  return buildPageMetadata({
    site,
    locale,
    path: `/jobs/${place.slug}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function PlacePage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const site = await getSite();
  const { absoluteUrl, citiesOf, getPlace, ui: allUi } = seoFor(site);
  const place = getPlace(slug);
  if (!place || !isSeoLocale(locale)) notFound();

  const copy = place[locale];
  const ui = allUi[locale];
  const placeName = place.name[locale];
  const parent = place.parent ? getPlace(place.parent) : undefined;
  const siblings = parent ? citiesOf(parent.slug).filter((c) => c.slug !== place.slug) : [];
  const children = place.kind === "country" ? citiesOf(place.slug) : [];

  const live = await getPlaceJobs(site.id, place.slug, place.terms);
  const employerPages = new Set((await getEmployers(site.id)).map((e) => e.slug));
  const searchPlace = place.name.en.replace(/ State$| & .*$/, "");
  const showLive = !!live && live.total >= 3;
  const fieldLinks = (await getIndexableCombos(site.id)).filter((c) => c.place.slug === place.slug);

  const crumbs: Crumb[] = [
    { name: ui.home, href: "/" },
    { name: ui.jobs, href: "/jobs" },
    ...(parent ? [{ name: parent.name[locale], href: `/jobs/${parent.slug}` }] : []),
    { name: placeName },
  ];

  const path = `/${locale}/jobs/${place.slug}`;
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
      name: copy.h1,
      description: copy.metaDescription,
      url: absoluteUrl(path),
      inLanguage: locale,
      dateModified: lastChanged(live?.latestAt),
      isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl(`/${locale}`) },
      about: { "@type": place.kind === "city" ? "City" : site.id === "usa" ? "State" : "Country", name: place.name.en },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumbs items={crumbs} />

          <header className="mt-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{copy.h1}</h1>
            {showLive && (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {ui.liveOpenings(live!.total)}
              </p>
            )}
            {showLive && (
              <p className="mt-2 text-xs text-foreground/50">{ui.updatedOn(monthYear(locale))}</p>
            )}
            {site.id === "usa" && <JobSearchBox locale={locale} location={searchPlace} className="mt-5" />}
            <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/80">
              {copy.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {ui.ctaPrimary}
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground/80 hover:bg-sand-100"
              >
                {ui.ctaSecondary}
              </Link>
            </div>
          </header>

          {showLive && (
            <section className="mt-12" aria-labelledby="latest-heading">
              <h2 id="latest-heading" className="text-2xl font-bold text-foreground">
                {ui.latestOpenings(placeName)}
              </h2>
              <p className="mt-1 text-xs text-foreground/50">{ui.liveNote}</p>
              <JobList jobs={live!.jobs} />
              {site.id === "usa" && live!.total > live!.jobs.length && (
                <Link href={searchPath({ location: searchPlace })} rel="nofollow" className="mt-4 inline-block rounded-full border border-emerald-600 px-6 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
                  {locale === "ar" ? `عرض كل الوظائف (${live!.total.toLocaleString("en-US")})` : `See all ${live!.total.toLocaleString("en-US")} jobs`}
                </Link>
              )}
              <p className="mt-3 text-sm text-foreground/70">
                <Link href="/signup" className="font-semibold text-emerald-700 hover:underline">
                  {ui.seeMatches}
                </Link>
              </p>

              {ui.workTypesLine(live!.remote, live!.hybrid, placeName) && (
                <p className="mt-4 text-sm text-foreground/70">
                  {ui.workTypesLine(live!.remote, live!.hybrid, placeName)}
                </p>
              )}

              {live!.companies.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-base font-semibold text-foreground">{ui.topEmployers(placeName)}</h3>
                  <p className="mt-1 text-xs text-foreground/50">{ui.employersNote(live!.scanned)}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {live!.companies.map((c) => (
                      <li
                        key={c.name}
                        dir="auto"
                        className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground/70"
                      >
                        {employerPages.has(employerSlug(c.name)) ? (
                          <Link href={`/jobs/company/${employerSlug(c.name)}`} className="hover:text-emerald-700 hover:underline">
                            {c.name} · {c.count}
                          </Link>
                        ) : (
                          `${c.name} · ${c.count}`
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {live!.industries.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-base font-semibold text-foreground">{ui.topFields}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {live!.industries.map((ind) => (
                      <li
                        key={ind.name}
                        dir="auto"
                        className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-foreground/70"
                      >
                        {ind.name} · {ind.count}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {fieldLinks.length > 0 && (
            <nav className="mt-12" aria-labelledby="fields-heading">
              <h2 id="fields-heading" className="text-2xl font-bold text-foreground">
                {locale === "ar" ? `تصفّح وظائف ${placeName} حسب المجال` : `Browse ${placeName} jobs by field`}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {fieldLinks.map((c) => (
                  <li key={c.category.slug}>
                    <Link
                      href={`/jobs/${place.slug}/${c.category.slug}`}
                      className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
                    >
                      {c.category.name[locale]} ({c.total})
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <section className="mt-12" aria-labelledby="sectors-heading">
            <h2 id="sectors-heading" className="text-2xl font-bold text-foreground">
              {ui.sectorsTitle(placeName)}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {copy.sectors.map((s) => (
                <li key={s.name} className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-sm font-semibold text-foreground">{s.name}</p>
                  <p className="mt-1 text-sm text-foreground/60">{s.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12" aria-labelledby="tips-heading">
            <h2 id="tips-heading" className="text-2xl font-bold text-foreground">
              {ui.tipsTitle}
            </h2>
            <ul className="mt-4 list-disc space-y-3 ps-5 text-base leading-relaxed text-foreground/80">
              {copy.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="mt-12 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6" aria-labelledby="help-heading">
            <h2 id="help-heading" className="text-xl font-bold text-foreground">
              {ui.howHelpsTitle}
            </h2>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-foreground/80">
              {ui.howHelps.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-foreground/60">{ui.freeNote}</p>
          </section>

          <section className="mt-12" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold text-foreground">
              {ui.faqTitle}
            </h2>
            <dl className="mt-4 space-y-5">
              {copy.faq.map((f) => (
                <div key={f.q}>
                  <dt className="text-base font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground/70">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {(children.length > 0 || siblings.length > 0 || parent) && (
            <nav className="mt-12" aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-2xl font-bold text-foreground">
                {ui.relatedTitle}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {parent && (
                  <li>
                    <Link
                      href={`/jobs/${parent.slug}`}
                      className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
                    >
                      {ui.moreIn(parent.name[locale])}
                    </Link>
                  </li>
                )}
                {[...children, ...siblings].map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/jobs/${c.slug}`}
                      className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100"
                    >
                      {c[locale].h1}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/guides"
                    className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100"
                  >
                    {ui.guides}
                  </Link>
                </li>
              </ul>
            </nav>
          )}

          <section className="mt-14 rounded-2xl bg-emerald-600 px-6 py-10 text-center text-white">
            <h2 className="text-2xl font-bold">{ui.ctaTitle(placeName)}</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-emerald-50/90">{ui.ctaBody}</p>
            <Link
              href="/signup"
              className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              {ui.ctaPrimary}
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
