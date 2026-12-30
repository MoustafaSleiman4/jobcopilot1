import type { MetadataRoute } from "next";
import { getSite } from "@/lib/site/server";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private / transactional areas: behind auth (or admin-only) and of no
      // use to a crawler. `*` matches the locale segment (/en, /ar).
      // forgot-password and reset-password are deliberately NOT blocked: they
      // carry a noindex tag, and a crawler can only see that tag if it is
      // allowed to fetch the page.
      disallow: [
        "/*/dashboard",
        "/*/admin",
        "/*/employer/dashboard",
        "/*/employer/onboarding",
        "/api/",
        // Search results: endless combinations of pages that are listed elsewhere.
        "/*/jobs/search",
        // Page data for clicks inside the site, not pages: see i18n/navigation.tsx.
        "/*?_rsc=",
        "/*&_rsc=",
      ],
    },
    sitemap: [`${site.url}/sitemap.xml`, ...(site.id === "usa" ? [`${site.url}/sitemap-jobs.xml`] : [])],
  };
}
