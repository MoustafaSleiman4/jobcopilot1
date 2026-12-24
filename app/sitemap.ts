import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getSite } from "@/lib/site/server";
import { getPublicPages } from "@/lib/seo/publicUrls";

// sitemap.ts is cached at build time by default, which froze the job pages at
// whatever existed on deploy day while the real ones moved on. Rendered per
// request instead; the jobs data behind it is still cached for an hour.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSite();
  const pages = await getPublicPages(site);
  return pages.flatMap(({ path, priority, changeFrequency, lastModified }) =>
    routing.locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: new Date(lastModified),
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(routing.locales.map((l) => [l, `${site.url}/${l}${path}`])),
          "x-default": `${site.url}/${routing.defaultLocale}${path}`,
        },
      },
    }))
  );
}
