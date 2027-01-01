import { routing } from "@/i18n/routing";
import type { Site } from "@/lib/site/config";
import { lastChanged } from "./site";
import { seoFor } from "./forSite";
import {
  assertFeedReadable,
  getIndexableCombos,
  getIndexableRegionPages,
  getEmployers,
  getLatestByPlace, getMarketSnapshot,
} from "./liveJobs";

// The one list of public, indexable pages: app/sitemap.ts publishes it and
// app/api/cron/indexnow tells Bing about the recently changed part of it.
// Private areas are left out here and blocked in robots.ts; login and the
// forgot/reset-password pages have no search value.

export type PublicPage = {
  /** Locale-less path ("" for home). */
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
  /**
   * Real last change: the newest job on a jobs page, or CONTENT_UPDATED for
   * hand-written pages. Never "now": Google ignores lastmod from sites that
   * report every page as changed on every crawl.
   */
  lastModified: string;
  /** A list of job titles, which are English on StatewiseJobs in both languages. */
  list?: true;
};

export async function getPublicPages(site: Site): Promise<PublicPage[]> {
  const { places, guides } = seoFor(site);
  await assertFeedReadable(site.id);
  const [combos, regionPages, latest, market, employers] = await Promise.all([
    getIndexableCombos(site.id),
    getIndexableRegionPages(site.id),
    getLatestByPlace(site.id),
    getMarketSnapshot(site.id), // null (and its page a 404) until there are enough jobs
    getEmployers(site.id),
  ]);
  // Every hand-written page of the USA site changed with its new name.
  const written = lastChanged(site.id === "usa" ? "2027-01-01" : undefined);
  const feed = lastChanged(latest.overall);

  return [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: written },
    { path: "/jobs", priority: 0.9, changeFrequency: "daily", lastModified: feed },
    ...(market ? [{ path: "/jobs/market", priority: 0.7, changeFrequency: "daily" as const, lastModified: feed }] : []),
    ...places.map((p) => ({
      path: `/jobs/${p.slug}`,
      priority: p.kind === "country" ? 0.8 : 0.7,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(latest.places.get(p.slug)),
    })),
    ...regionPages.map((r) => ({
      path: `/jobs/all/${r.category.slug}`,
      list: true as const,
      priority: 0.7,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(r.latestAt),
    })),
    ...combos.map((c) => ({
      path: `/jobs/${c.place.slug}/${c.category.slug}`,
      list: true as const,
      priority: 0.6,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(c.latestAt),
    })),
    ...(employers.length ? [{ path: "/jobs/companies", priority: 0.7, changeFrequency: "daily" as const, lastModified: feed }] : []),
    ...employers.map((e) => ({
      path: `/jobs/company/${e.slug}`,
      list: true as const,
      priority: 0.6,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(e.latestAt),
    })),
    { path: "/guides", priority: 0.7, changeFrequency: "monthly", lastModified: written },
    ...guides.map((g) => ({
      path: `/guides/${g.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: lastChanged(g.published),
    })),
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly", lastModified: written },
    { path: "/signup", priority: 0.7, changeFrequency: "monthly", lastModified: written },
    ...(site.id === "usa" ? [{ path: "/about", priority: 0.5, changeFrequency: "monthly" as const, lastModified: lastChanged("2027-01-01") }] : []),
    { path: "/help", priority: 0.5, changeFrequency: "monthly", lastModified: written },
    { path: "/employer/signup", priority: 0.5, changeFrequency: "monthly", lastModified: written },
  ];
}

/**
 * The languages a page is announced in. On StatewiseJobs the Arabic copy of a
 * job list shows the same English job titles under Arabic headings, and Google spent its visits on
 * those and then left them out. They stay open to visitors, just not announced.
 */
export function pageLocales(site: Site, page: PublicPage) {
  return site.id === "usa" && page.list ? (["en"] as const) : routing.locales;
}

export function pageUrls(site: Site, page: PublicPage): string[] {
  return pageLocales(site, page).map((l) => `${site.url}/${l}${page.path}`);
}
