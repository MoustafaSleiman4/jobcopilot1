import type { Metadata } from "next";
import type { Site } from "@/lib/site/config";

export const LOCALES = ["en", "ar"] as const;
export type SeoLocale = (typeof LOCALES)[number];

/**
 * The date the hand-written SEO content (country/city pages, guides, hubs)
 * was last revised. Used for sitemap <lastmod> and Article dateModified.
 * Bump it when you edit that content — NOT on every request: a lastmod that
 * changes on every crawl teaches Google to ignore it.
 */
export const CONTENT_UPDATED = "2026-12-24";

/** Newest of the content revision date and the latest job shown on a page. */
export function lastChanged(latestJobAt?: string | null): string {
  return latestJobAt && latestJobAt > CONTENT_UPDATED ? latestJobAt : CONTENT_UPDATED;
}

/** "December 2026" / "ديسمبر 2026", for titles and "updated" labels. */
export function monthYear(locale: SeoLocale, d = new Date()): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function isSeoLocale(value: string): value is SeoLocale {
  return (LOCALES as readonly string[]).includes(value);
}

// Search results cut longer ones off, and Bing reports them as errors.
const MAX_TITLE = 70;
const MAX_DESCRIPTION = 160;

/** Leaves out the site name, then a closing "(December 2026)", when there is no room. */
function fitTitle(title: string, siteName: string): string {
  const full = `${title} | ${siteName}`;
  if (full.length <= MAX_TITLE) return full;
  return title.length <= MAX_TITLE ? title : title.replace(/ \([^()]*\d{4}\)$/, "");
}

/** Ends on a whole sentence where that leaves enough text, otherwise on a whole word. */
export function fitDescription(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION);
  const sentence = Math.max(...[". ", "؟ ", "? ", "! "].map((end) => cut.lastIndexOf(end)));
  if (sentence >= 80) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(" ", MAX_DESCRIPTION - 2)).replace(/[\s,،;:–—-]+$/, "") + "…";
}

/**
 * Complete per-page metadata (canonical, hreflang, Open Graph, Twitter).
 *
 * Why this exists: Next merges metadata SHALLOWLY by top-level key, so a page
 * that sets `openGraph: { url }` wipes the layout's og:title / og:description
 * / og:site_name for that page — link previews (WhatsApp, LinkedIn, X) and
 * some crawlers then see a bare card. Passing everything through here keeps
 * every page's tags complete and consistent.
 *
 * `path` is the locale-less path ("" for home, "/pricing", "/jobs/dubai").
 */
export function buildPageMetadata(opts: {
  site: Site;
  locale: string;
  path: string;
  title: string;
  description: string;
  /** Page title without the "| <site name>" template suffix, for social cards. */
  socialTitle?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const { site, locale, path, title, noindex, type = "website" } = opts;
  const description = fitDescription(opts.description);
  const url = `/${locale}${path}`;
  // Setting openGraph here also drops the image Next adds from opengraph-image.tsx.
  const images = [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630 }];
  const socialTitle = opts.socialTitle ?? `${title} | ${site.name}`;

  return {
    title: { absolute: fitTitle(title, site.name) },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `/en${path}`,
        ar: `/ar${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_AR"],
      type,
      images,
      ...(type === "article" && opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(type === "article" && opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
