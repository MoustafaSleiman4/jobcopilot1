import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
  // Every public page lists its own language versions (lib/seo/site.ts). The
  // header next-intl would add names a different x-default, one that redirects.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
