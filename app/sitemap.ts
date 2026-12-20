import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/seo/site";
import { PLACES } from "@/lib/seo/places";
import { GUIDES } from "@/lib/seo/guides";

// Only public, indexable routes. Private areas (dashboard, admin, employer
// dashboard/onboarding) are left out here and blocked in robots.ts; the
// forgot/reset-password pages are noindex.
//
// lastModified is a FIXED date (bump CONTENT_UPDATED in lib/seo/site.ts when
// you revise page content). It used to be `new Date()`, which reported every
// URL as "changed just now" on every crawl — Google learns to ignore lastmod
// from sites that do that.
type Entry = { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" };

function entries(): Entry[] {
  return [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/jobs", priority: 0.9, changeFrequency: "daily" },
    ...PLACES.map((p) => ({
      path: `/jobs/${p.slug}`,
      priority: p.kind === "country" ? 0.8 : 0.7,
      changeFrequency: "daily" as const,
    })),
    { path: "/guides", priority: 0.7, changeFrequency: "monthly" },
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/signup", priority: 0.7, changeFrequency: "monthly" },
    { path: "/login", priority: 0.4, changeFrequency: "monthly" },
    { path: "/help", priority: 0.5, changeFrequency: "monthly" },
    { path: "/employer/signup", priority: 0.5, changeFrequency: "monthly" },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return entries().flatMap(({ path, priority, changeFrequency }) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(CONTENT_UPDATED),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
      },
    }))
  );
}
