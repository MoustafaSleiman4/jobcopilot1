import { routing } from "@/i18n/routing";
import { SITE_URL, lastChanged } from "./site";
import { PLACES } from "./places";
import { GUIDES } from "./guides";
import {
  assertFeedReadable,
  getIndexableCombos,
  getIndexableRegionPages,
  getLatestByPlace,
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
};

export async function getPublicPages(): Promise<PublicPage[]> {
  await assertFeedReadable();
  const [combos, regionPages, latest] = await Promise.all([
    getIndexableCombos(),
    getIndexableRegionPages(),
    getLatestByPlace(),
  ]);
  const written = lastChanged();
  const feed = lastChanged(latest.overall);

  return [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: written },
    { path: "/jobs", priority: 0.9, changeFrequency: "daily", lastModified: feed },
    { path: "/jobs/market", priority: 0.7, changeFrequency: "daily", lastModified: feed },
    ...PLACES.map((p) => ({
      path: `/jobs/${p.slug}`,
      priority: p.kind === "country" ? 0.8 : 0.7,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(latest.places.get(p.slug)),
    })),
    ...regionPages.map((r) => ({
      path: `/jobs/all/${r.category.slug}`,
      priority: 0.7,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(r.latestAt),
    })),
    ...combos.map((c) => ({
      path: `/jobs/${c.place.slug}/${c.category.slug}`,
      priority: 0.6,
      changeFrequency: "daily" as const,
      lastModified: lastChanged(c.latestAt),
    })),
    { path: "/guides", priority: 0.7, changeFrequency: "monthly", lastModified: written },
    ...GUIDES.map((g) => ({
      path: `/guides/${g.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: written,
    })),
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly", lastModified: written },
    { path: "/signup", priority: 0.7, changeFrequency: "monthly", lastModified: written },
    { path: "/help", priority: 0.5, changeFrequency: "monthly", lastModified: written },
    { path: "/employer/signup", priority: 0.5, changeFrequency: "monthly", lastModified: written },
  ];
}

export function pageUrls(path: string): string[] {
  return routing.locales.map((l) => `${SITE_URL}/${l}${path}`);
}
