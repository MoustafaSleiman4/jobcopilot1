import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { SITES } from "@/lib/site/config";
import { getSite } from "@/lib/site/server";
import { seoFor } from "@/lib/seo/forSite";
import { isSeoLocale } from "@/lib/seo/site";

// The link each site shows to the other one.
const SISTER = {
  gulf: { site: SITES.usa, label: { en: "Jobs in the USA", ar: "وظائف في أمريكا" } },
  usa: { site: SITES.gulf, label: { en: "Jobs in the Gulf", ar: "وظائف في الخليج" } },
};

// Sitewide footer. Besides the brand block it carries real crawlable link
// columns (product, jobs by country, guides, employers) — before this the
// footer had no links at all, so search engines had no internal path from the
// homepage to anything but the navbar's pricing link.
export default async function Footer() {
  const site = await getSite();
  const { countries, guides, ui: allUi } = seoFor(site);
  const t = await getTranslations("footer");
  const rawLocale = await getLocale();
  const locale = isSeoLocale(rawLocale) ? rawLocale : "en";
  const ui = allUi[locale];
  const sister = SISTER[site.id];
  const year = new Date().getFullYear();

  const linkClass = "text-sm text-foreground/70 hover:text-emerald-700 hover:underline";
  const headingClass = "text-sm font-semibold text-foreground";

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1fr]">
          <div className="flex flex-col items-start gap-3">
            <Logo />
            <p className="max-w-xs text-sm text-foreground/60">{t("tagline")}</p>
            {site.socialLinks && <SocialLinks className="mt-1" />}
          </div>

          <nav aria-label={ui.footerProduct}>
            <p className={headingClass}>{ui.footerProduct}</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/pricing" className={linkClass}>{ui.pricing}</Link></li>
              <li><Link href="/signup" className={linkClass}>{ui.signUp}</Link></li>
              <li><Link href="/login" className={linkClass}>{ui.logIn}</Link></li>
              <li><Link href="/help" className={linkClass}>{ui.help}</Link></li>
            </ul>
          </nav>

          <nav aria-label={ui.footerJobs}>
            <p className={headingClass}>{ui.footerJobs}</p>
            <ul className="mt-3 space-y-2">
              {/* The biggest ones; the jobs page has them all. */}
              {countries.slice(0, 15).map((c) => (
                <li key={c.slug}>
                  <Link href={`/jobs/${c.slug}`} className={linkClass}>
                    {c.name[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/jobs" className={`${linkClass} font-semibold`}>
                  {ui.allCountries}
                </Link>
              </li>
              {site.id === "usa" && (
                <li>
                  <Link href="/jobs/companies" className={`${linkClass} font-semibold`}>
                    {locale === "ar" ? "الوظائف حسب الشركة" : "Jobs by company"}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <nav aria-label={ui.footerGuides}>
            <p className={headingClass}>{ui.footerGuides}</p>
            <ul className="mt-3 space-y-2">
              {guides.slice(0, 6).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className={linkClass}>
                    {g[locale].title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guides" className={`${linkClass} font-semibold`}>
                  {ui.allGuides}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={ui.footerCompany}>
            <p className={headingClass}>{ui.footerCompany}</p>
            <ul className="mt-3 space-y-2">
              {site.id === "usa" && (
                <li><Link href="/about" className={linkClass}>{locale === "ar" ? "عن الموقع" : "About us"}</Link></li>
              )}
              <li><Link href="/employer/signup" className={linkClass}>{ui.employers}</Link></li>
              <li>
                <a href={`${sister.site.url}/${locale}`} className={linkClass}>
                  {sister.label[locale]} ({sister.site.name})
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-border pt-6 text-center text-xs text-foreground/40">
          © {year} {site.name}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
