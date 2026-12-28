import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";
import { routing } from "@/i18n/routing";
import { publicMessages } from "@/lib/i18n-public";
import { getSite } from "@/lib/site/server";
import { SiteProvider } from "@/lib/site/client";
// Self-hosted fonts (no runtime fetch to Google Fonts required).
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/tajawal/800.css";
import "../globals.css";

const USA_META = {
  en: {
    title: "AmericaJobCopilot — Jobs in the USA by State & City | AI Resume",
    description:
      "Search live job openings in the USA, from New York and Texas to California and Florida. Build an AI-enhanced resume and track every application.",
  },
  ar: {
    title: "AmericaJobCopilot — وظائف في أمريكا حسب الولاية والمدينة",
    description:
      "ابحث عن وظائف حقيقية في أمريكا من نيويورك وتكساس إلى كاليفورنيا وفلوريدا. أنشئ سيرة ذاتية بالذكاء الاصطناعي وتابع كل طلباتك.",
  },
};

// Locale-aware metadata (title/description are localized, and each locale
// gets a canonical URL plus hreflang alternates pointing at the other one)
// instead of one static object shared by both /en and /ar — search engines
// otherwise have no way to know the Arabic and English pages are the same
// content in two languages, and Arabic search results would show English
// titles/descriptions.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // Job-search-led title/description for search results (the on-page hero keeps
  // its own copy): the exact phrases people type are in the snippet.
  const isAr = locale === "ar";
  const site = await getSite();
  const usa = site.id === "usa" ? USA_META[isAr ? "ar" : "en"] : null;
  const title = usa?.title ?? (isAr
    ? "GulfJobCopilot — وظائف في دبي والسعودية وقطر والخليج"
    : "GulfJobCopilot — Jobs in Dubai, Saudi Arabia, Qatar & the Gulf");
  const description = usa?.description ?? (isAr
    ? "ابحث عن وظائف شاغرة حقيقية في دبي والإمارات والسعودية وقطر والكويت والبحرين وعُمان ومصر والأردن ولبنان. أنشئ سيرة ذاتية بالذكاء الاصطناعي."
    : "Search live job openings in Dubai, the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and Lebanon. Build an AI-enhanced resume.");
  const path = `/${locale}`;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: title,
      template: `%s | ${site.name}`,
    },
    description,
    applicationName: site.name,
    keywords: usa ? ["jobs in the USA", "US jobs", "jobs near me", "remote jobs USA", "AI resume builder", "ATS resume", "job search", "وظائف في أمريكا"] : [
      "jobs in Saudi Arabia",
      "jobs in UAE",
      "jobs in Dubai",
      "jobs in Lebanon",
      "Gulf jobs",
      "Middle East job search",
      "AI resume builder",
      "resume enhancer",
      "job search Beirut",
      "وظائف الخليج",
      "وظائف لبنان",
      "السيرة الذاتية",
    ],
    alternates: {
      canonical: path,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    icons: {
      icon: site.favicon,
      apple: site.appleIcon,
    },
    // Search-console ownership meta tags, driven by env vars so no code
    // change is needed: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION and/or
    // NEXT_PUBLIC_BING_SITE_VERIFICATION in Vercel if you prefer the
    // HTML-tag method over DNS verification. Both are omitted when unset.
    ...(site.id === "gulf" && (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION)
      ? {
          verification: {
            ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
              ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
              : {}),
            ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
              ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
              : {}),
          },
        }
      : {}),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Render every route dynamically rather than attempting static prerendering.
// (Turbopack's static-generation pass for this Next.js/next-intl combo has a
// build-time bug resolving the next-intl request config on some routes —
// forcing dynamic rendering here sidesteps it. Fine for an MVP; revisit once
// the upstream issue is fixed if static rendering/ISR is wanted for the
// marketing pages.)
export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const site = await getSite();
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} data-site={site.id}>
      <head>
        {/* Sets `data-theme` on <html> synchronously, before first paint —
            same light/dark palette switch the toggle in components/
            Navbar.tsx writes to localStorage, just applied immediately here
            so a returning dark-mode visitor (or anyone with a dark OS
            preference and no saved choice) never sees a flash of the light
            theme before React hydrates. This script never reads anything
            from the page itself and writes only a single DOM attribute, so
            there's nothing for React's hydration diff to disagree with. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var t=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased">
        <NextIntlClientProvider locale={locale} messages={publicMessages(messages)}>
          <SiteProvider id={site.id}>{children}</SiteProvider>
        </NextIntlClientProvider>
        {/* Vercel Web Analytics (cookieless visitor / page-view counts). The
            script is served by Vercel itself once Web Analytics is enabled
            for the project; before that it is a harmless 404.
            Both sites report to one project, which doesn't record the host, so
            AmericaJobCopilot's pages are counted under /america. Robots that run
            scripts (Google's does) are left out, and so is everything after "?",
            which can hold a password-reset code. */}
        <Script id="vercel-analytics-init" strategy="afterInteractive">
          {`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
window.va('beforeSend', function (e) {
  if (navigator.webdriver || /bot|crawl|spider|headless|lighthouse|inspect|preview/i.test(navigator.userAgent)) return null;
  var u = new URL(e.url);
  u.search = ''; u.hash = '';
  ${site.id === "usa" ? "if (u.pathname.indexOf('/america') !== 0) u.pathname = '/america' + u.pathname;" : ""}
  return Object.assign({}, e, { url: u.toString() });
});`}
        </Script>
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" defer />
      </body>
    </html>
  );
}
