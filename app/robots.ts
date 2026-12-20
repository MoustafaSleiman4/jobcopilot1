import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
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
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
