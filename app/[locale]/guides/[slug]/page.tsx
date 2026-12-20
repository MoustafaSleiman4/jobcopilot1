import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { GUIDES, getGuide } from "@/lib/seo/guides";
import { SEO_UI } from "@/lib/seo/ui";
import { CONTENT_UPDATED, LOCALES, SITE_NAME, absoluteUrl, buildPageMetadata, isSeoLocale } from "@/lib/seo/site";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => GUIDES.map((g) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!guide || !isSeoLocale(locale)) return {};
  const copy = guide[locale];
  return buildPageMetadata({
    locale,
    path: `/guides/${guide.slug}`,
    title: copy.title,
    description: copy.description,
    type: "article",
    publishedTime: guide.published,
    modifiedTime: CONTENT_UPDATED,
  });
}

function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso)
  );
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!guide || !isSeoLocale(locale)) notFound();

  const copy = guide[locale];
  const ui = SEO_UI[locale];
  const path = `/${locale}/guides/${guide.slug}`;
  const others = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: ui.guides, item: absoluteUrl(`/${locale}/guides`) },
        { "@type": "ListItem", position: 3, name: copy.title, item: absoluteUrl(path) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: copy.title,
      description: copy.description,
      inLanguage: locale,
      datePublished: guide.published,
      dateModified: CONTENT_UPDATED,
      mainEntityOfPage: absoluteUrl(path),
      author: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: absoluteUrl("/"),
        logo: { "@type": "ImageObject", url: absoluteUrl("/logo-mark.png") },
      },
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <article className="mx-auto max-w-3xl px-6">
          <Breadcrumbs items={[{ name: ui.home, href: "/" }, { name: ui.guides, href: "/guides" }, { name: copy.title }]} />
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-2 text-xs text-foreground/50">
            {ui.updated}: <time dateTime={CONTENT_UPDATED}>{formatDate(CONTENT_UPDATED, locale)}</time>
          </p>
          <p className="mt-5 text-lg leading-relaxed text-foreground/80">{copy.intro}</p>

          {copy.sections.map((s) => (
            <section key={s.h} className="mt-9">
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">{s.h}</h2>
              {s.p?.map((para, i) => (
                <p key={i} className="mt-3 text-base leading-relaxed text-foreground/80">
                  {para}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-2 ps-5 text-base leading-relaxed text-foreground/80">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
            <h2 className="text-lg font-bold text-foreground">{ui.keyTakeaway}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{copy.takeaway}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {ui.ctaPrimary}
              </Link>
              <Link
                href="/jobs"
                className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-foreground/80 hover:bg-sand-100"
              >
                {ui.openRoles}
              </Link>
            </div>
          </aside>

          <nav className="mt-12" aria-labelledby="more-guides">
            <h2 id="more-guides" className="text-xl font-bold text-foreground">
              {ui.moreGuides}
            </h2>
            <ul className="mt-3 space-y-2">
              {others.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="text-sm font-medium text-emerald-700 hover:underline">
                    {g[locale].title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
