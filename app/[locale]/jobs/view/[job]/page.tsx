import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Building2, CalendarDays, ExternalLink, FileText, MapPin, Wallet } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";
import JobList from "@/components/seo/JobList";
import JsonLd from "@/components/seo/JsonLd";
import { getSite } from "@/lib/site/server";
import { isSignedIn } from "@/lib/supabase/signedIn";
import { seoFor } from "@/lib/seo/forSite";
import { getJobPage, type JobPage } from "@/lib/seo/jobPage";
import { employerSlug, jobPath } from "@/lib/seo/jobPath";
import { getEmployers, getSimilarJobs } from "@/lib/seo/liveJobs";
import { type SeoLocale, buildPageMetadata, isSeoLocale } from "@/lib/seo/site";

// One job in the United States, with the employer's full text. Everyone can read it,
// which Google's job results require; the link to apply is for signed-in members and
// is never sent to a guest's browser. The JobPosting data is what makes the page
// eligible for Google's jobs box.

type Params = { locale: string; job: string };

const T = {
  en: {
    apply: "Apply on company site",
    applyNote: "Both are free. Applying opens the employer's own page.",
    join: "Sign up free to apply",
    joinNote: "It's free, and you'll come straight back to this job.",
    haveAccount: "Already have an account?",
    logIn: "Log in",
    posted: (d: string) => `Posted ${d}`,
    about: "About this job",
    remote: "Remote",
    hybrid: "Hybrid",
    per: { YEAR: "a year", HOUR: "an hour" },
    ctaTitle: "Give this application a better chance",
    ctaBody: "Create a free account to build your resume with AI and match it to this job before you apply.",
    ctaButton: "Build my resume free",
    applyShort: "Apply",
    resumeShort: "Free resume",
    similar: "Similar jobs",
    more: "More jobs",
    atCompany: (c: string) => `Jobs at ${c}`,
  },
  ar: {
    apply: "التقديم على موقع الشركة",
    applyNote: "كلاهما مجاني. التقديم يفتح صفحة صاحب العمل.",
    join: "سجّل مجانًا للتقديم",
    joinNote: "التسجيل مجاني، وستعود مباشرة إلى هذه الوظيفة.",
    haveAccount: "لديك حساب؟",
    logIn: "تسجيل الدخول",
    posted: (d: string) => `نُشرت في ${d}`,
    about: "عن هذه الوظيفة",
    remote: "عن بُعد",
    hybrid: "هجين",
    per: { YEAR: "سنويًا", HOUR: "في الساعة" },
    ctaTitle: "عزّز فرصتك في هذه الوظيفة",
    ctaBody: "أنشئ حسابًا مجانيًا لإعداد سيرتك الذاتية بالذكاء الاصطناعي ومواءمتها مع هذه الوظيفة قبل التقديم.",
    ctaButton: "أنشئ سيرتي مجانًا",
    applyShort: "قدّم الآن",
    resumeShort: "سيرة مجانية",
    similar: "وظائف مشابهة",
    more: "المزيد من الوظائف",
    atCompany: (c: string) => `وظائف ${c}`,
  },
};

const placesOf = (location: string) => location.split(" | ");
const plainText = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

function payText(job: JobPage, locale: SeoLocale): string | null {
  if (!job.salary) return null;
  const { min, max, unit } = job.salary;
  const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
  return `${min === max ? usd(min) : `${usd(min)} – ${usd(max)}`} ${T[locale].per[unit]}`;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, job: slug } = await params;
  const site = await getSite();
  if (!isSeoLocale(locale)) return {};
  const job = await getJobPage(site.id, slug);
  if (!job) return {};
  const [first, ...rest] = placesOf(job.location);
  const path = jobPath(job);
  const metadata = buildPageMetadata({
    site,
    locale,
    path,
    title: `${job.title} at ${job.company}, ${first}`,
    description: `${job.company} is hiring: ${job.title} in ${first}${rest.length ? " and other locations" : ""}. ${plainText(job.html).slice(0, 200)}`,
  });
  // The job itself is in English on both versions, so only the English one is indexed.
  return { ...metadata, alternates: { canonical: `/en${path}` } };
}

function jobPosting(job: JobPage, url: string) {
  const places = placesOf(job.location);
  const anywhere = job.location === "United States";
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.html,
    datePosted: job.postedAt,
    identifier: { "@type": "PropertyValue", name: job.company, value: job.id },
    hiringOrganization: { "@type": "Organization", name: job.company },
    url,
    directApply: false,
    ...(job.employmentType && { employmentType: job.employmentType }),
    // Only a job open to the whole country is marked remote: "remote or in the
    // office" is not what Google means by it.
    ...(anywhere && job.workType === "remote"
      ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "USA" } }
      : {
          jobLocation: places.map((p) => {
            const parts = p.split(", ");
            const region = p === "United States" ? null : parts[parts.length - 1];
            return {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                ...(parts.length > 1 && { addressLocality: parts[0] }),
                ...(region && { addressRegion: region }),
                addressCountry: "US",
              },
            };
          }),
        }),
    ...(job.salary && {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: job.salary.currency,
        value: { "@type": "QuantitativeValue", minValue: job.salary.min, maxValue: job.salary.max, unitText: job.salary.unit },
      },
    }),
  };
}

export default async function JobViewPage({ params }: { params: Promise<Params> }) {
  const { locale, job: slug } = await params;
  const site = await getSite();
  if (!isSeoLocale(locale)) notFound();
  const job = await getJobPage(site.id, slug);
  if (!job) notFound();
  const path = jobPath(job);
  if (path !== `/jobs/view/${slug}`) permanentRedirect(`/${locale}${path}`);

  const t = T[locale];
  const { absoluteUrl, places, ui: allUi } = seoFor(site);
  const ui = allUi[locale];
  const [similar, employers] = await Promise.all([getSimilarJobs(site.id, job, 8), getEmployers(site.id)]);
  const employerPage = employers.find((e) => e.slug === employerSlug(job.company));
  const first = placesOf(job.location)[0];
  const [cityName, stateName] = first.includes(", ") ? first.split(", ") : [null, first];
  const state = places.find((p) => p.kind === "country" && p.name.en.replace(/ State$/, "") === stateName);
  const city = places.find((p) => p.kind === "city" && p.terms.includes(`${cityName}, ${stateName}`));
  const crumbs: Crumb[] = [
    { name: ui.home, href: "/" },
    { name: ui.jobs, href: "/jobs" },
    ...(state ? [{ name: state.name[locale], href: `/jobs/${state.slug}` }] : []),
    ...(city ? [{ name: city.name[locale], href: `/jobs/${city.slug}` }] : []),
    { name: job.title },
  ];
  const pay = payText(job, locale);
  const posted = new Date(job.postedAt).toLocaleDateString(locale === "ar" ? "ar-u-nu-latn" : "en-US", { dateStyle: "medium", timeZone: "UTC" });
  // After signing up they land where the resume is built.
  const signUp = "/signup?next=/dashboard/resume";
  const member = await isSignedIn();
  const join = `/signup?next=${path}`;
  const applyButton = !member ? (
    <div>
      <Link href={join} rel="nofollow" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
        {t.join}
      </Link>
      <p className="mt-2 text-xs text-foreground/60">
        {t.joinNote} {t.haveAccount}{" "}
        <Link href={`/login?next=${path}`} rel="nofollow" className="font-semibold text-emerald-700 hover:underline">{t.logIn}</Link>
      </p>
    </div>
  ) : (
    <div>
      <div className="flex flex-wrap gap-3">
      <a
        href={job.applyUrl}
        target="_blank"
        rel="noopener nofollow"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        {t.apply}
        <ExternalLink size={15} aria-hidden="true" />
      </a>
      <Link href={signUp} rel="nofollow" className="inline-flex items-center gap-2 rounded-full border border-emerald-600 px-6 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
        <FileText size={15} aria-hidden="true" />
        {t.ctaButton}
      </Link>
      </div>
      <p className="mt-2 text-xs text-foreground/50">{t.applyNote}</p>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd
        data={[
          jobPosting(job, absoluteUrl(`/en${path}`)),
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              item: absoluteUrl(c.href ? `/${locale}${c.href === "/" ? "" : c.href}` : `/${locale}${path}`),
            })),
          },
        ]}
      />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-6">
          <Breadcrumbs items={crumbs} />

          <header className="mt-5">
            <h1 dir="auto" className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{job.title}</h1>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/70">
              <li className="flex items-center gap-1.5 font-semibold text-foreground">
                <Building2 size={15} aria-hidden="true" />{" "}
                {employerPage ? (
                  <Link href={`/jobs/company/${employerPage.slug}`} className="hover:text-emerald-700 hover:underline">{job.company}</Link>
                ) : (
                  job.company
                )}
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin size={15} aria-hidden="true" /> {placesOf(job.location).join(" · ")}
                {job.workType === "remote" || job.workType === "hybrid" ? ` (${t[job.workType]})` : ""}
              </li>
              {pay && (
                <li className="flex items-center gap-1.5">
                  <Wallet size={15} aria-hidden="true" /> {pay}
                </li>
              )}
              <li className="flex items-center gap-1.5">
                <CalendarDays size={15} aria-hidden="true" /> {t.posted(posted)}
              </li>
            </ul>
            <div className="mt-6">{applyButton}</div>
          </header>

          <section className="mt-10" aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-2xl font-bold text-foreground">{t.about}</h2>
            <div
              dir="ltr"
              lang="en"
              className="mt-4 text-start text-base leading-relaxed text-foreground/80 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_h4]:mt-5 [&_h4]:font-semibold [&_h4]:text-foreground [&_li]:mt-1.5 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:ps-5 [&_p]:mt-3 [&_strong]:text-foreground [&_ul]:my-3 [&_ul]:list-disc [&_ul]:ps-5"
              dangerouslySetInnerHTML={{ __html: job.html }}
            />
            <div className="mt-8">{applyButton}</div>
          </section>

          <section className="mt-12 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
            <h2 className="text-xl font-bold text-foreground">{t.ctaTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{t.ctaBody}</p>
            <Link href={signUp} rel="nofollow" className="mt-4 inline-block rounded-full border border-emerald-600 px-6 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
              {t.ctaButton}
            </Link>
          </section>

          {similar.length > 0 && (
            <section className="mt-12" aria-labelledby="similar-heading">
              <h2 id="similar-heading" className="text-2xl font-bold text-foreground">{t.similar}</h2>
              <JobList jobs={similar} />
            </section>
          )}

          <nav className="mt-8 flex flex-wrap gap-2" aria-label={t.more}>
            {employerPage && (
              <Link href={`/jobs/company/${employerPage.slug}`} className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50">
                {t.atCompany(employerPage.name)}
              </Link>
            )}
            {[city, state].map((p) => p && (
              <Link key={p.slug} href={`/jobs/${p.slug}`} className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50">
                {p[locale].h1}
              </Link>
            ))}
            <Link href="/jobs" className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground/80 hover:bg-sand-100">
              {ui.allCountries}
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
      {/* On a phone the text is long and the button scrolls away, so it stays within reach. */}
      <div className="sticky bottom-0 z-30 flex gap-3 border-t border-border bg-surface px-4 py-3 sm:hidden">
        {member ? (
          <>
            <a href={job.applyUrl} target="_blank" rel="noopener nofollow" className="flex-1 rounded-full bg-emerald-600 py-3 text-center text-sm font-semibold text-white">
              {t.applyShort}
            </a>
            <Link href={signUp} rel="nofollow" className="flex-1 rounded-full border border-emerald-600 py-3 text-center text-sm font-semibold text-emerald-700">
              {t.resumeShort}
            </Link>
          </>
        ) : (
          <Link href={join} rel="nofollow" className="flex-1 rounded-full bg-emerald-600 py-3 text-center text-sm font-semibold text-white">
            {t.join}
          </Link>
        )}
      </div>
    </div>
  );
}
