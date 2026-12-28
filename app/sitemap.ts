import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getSite } from "@/lib/site/server";
import { getPublicPages, pageLocales } from "@/lib/seo/publicUrls";

// sitemap.ts is cached at build time by default, which froze the job pages at
// whatever existed on deploy day while the real ones moved on. Rendered per
// request instead; the jobs data behind it is still cached for an hour.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSite();
  const pages = await getPublicPages(site);
  return pages.flatMap((page) => {
    const { path, priority, changeFrequency, lastModified } = page;
    const locales = pageLocales(site, page);
    return locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: new Date(lastModified),
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])),
          "x-default": `${site.url}/${routing.defaultLocale}${path}`,
        },
      },
    }));
  });
}
