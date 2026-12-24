import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://gulfjobcopilot.com").replace(/\/$/, "");
export const SITE_NAME = "GulfJobCopilot";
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

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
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
  locale: string;
  path: string;
  title: string;
  description: string;
  /** Page title without the "| GulfJobCopilot" template suffix, for social cards. */
  socialTitle?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const { locale, path, title, description, noindex, type = "website" } = opts;
  const url = `/${locale}${path}`;
  const socialTitle = opts.socialTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title,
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
      siteName: SITE_NAME,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_AR"],
      type,
      ...(type === "article" && opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(type === "article" && opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: socialTitle, description },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
