import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { getSite } from "@/lib/site/server";
import { seoFor } from "@/lib/seo/forSite";
import { buildPageMetadata, isSeoLocale } from "@/lib/seo/site";

// Who runs StatewiseJobs and where its jobs come from. Every statement here
// describes what the code does (lib/usaJobCrawler.ts, lib/seo/jobPage.ts), so
// change it when that changes. USA site only.

const T = {
  en: {
    title: "About StatewiseJobs: Where Our Jobs Come From",
    description: "Who runs StatewiseJobs, where its US job listings come from, how often they are checked, what is free and what we don't do.",
    h1: "About StatewiseJobs",
    name: "About",
    intro: "StatewiseJobs is a job-search site for the United States, made by the team behind GulfJobCopilot. It brings openings from many employers into one place and helps you apply with a better resume.",
    sections: [
      { h: "Where the jobs come from", p: ["Most listings come straight from employers' own career boards, through the public job feeds of Greenhouse, Lever and Ashby. Those jobs have a full page here, with the employer's own text and, for Pro members, a link to apply on the employer's site. Other listings come from a job search partner and show only the title, company and place."] },
      { h: "How they stay current", p: ["We check the employers' boards every day. Jobs that are no longer published drop off within about a week, and often sooner. If you find one that has closed, the employer's own page is always the final word."] },
      { h: "Pay", p: ["When an employer states a pay range in a form we can read reliably, we show it as written. We don't estimate salaries for jobs that don't give one."] },
      { h: "What is free", p: ["Anyone can search and read job descriptions. A free account adds one resume with an AI enhancement and saved jobs. Applying is part of the Pro plan, which pays for the site. Pro opens the application link for every job and adds AI cover letters, reports and Auto Apply, which prepares applications for you to send."] },
      { h: "What we don't do", p: ["We are not an employer, a recruiter or an immigration service. We don't sponsor visas, and we never ask for money in exchange for a job."] },
    ],
    jobs: "Browse jobs", help: "Help and contact",
  },
  ar: {
    title: "عن StatewiseJobs: من أين تأتي وظائفنا",
    description: "من يدير StatewiseJobs، ومن أين تأتي وظائفه في أمريكا، وكم مرة تُراجع، وما المجاني، وما الذي لا نفعله.",
    h1: "عن StatewiseJobs",
    name: "عن الموقع",
    intro: "StatewiseJobs موقع بحث عن وظائف في الولايات المتحدة من الفريق الذي أنشأ GulfJobCopilot. يجمع وظائف أصحاب عمل كثيرين في مكان واحد ويساعدك على التقديم بسيرة أفضل.",
    sections: [
      { h: "من أين تأتي الوظائف", p: ["تأتي معظم الوظائف مباشرة من صفحات التوظيف لدى أصحاب العمل عبر الخدمات العامة في Greenhouse وLever وAshby. ولهذه الوظائف صفحة كاملة هنا بنص صاحب العمل، ورابط للتقديم على موقعه لمشتركي Pro. أما الوظائف الأخرى فتأتي من شريك بحث عن وظائف ويظهر منها المسمى والشركة والمكان فقط."] },
      { h: "كيف تبقى محدّثة", p: ["نراجع صفحات أصحاب العمل يوميًا. وتختفي الوظائف التي لم تعد منشورة خلال أسبوع تقريبًا، وغالبًا قبل ذلك. وإن وجدت وظيفة مغلقة فصفحة صاحب العمل هي المرجع دائمًا."] },
      { h: "الأجور", p: ["عندما يذكر صاحب العمل نطاق أجر يمكننا قراءته بدقة نعرضه كما هو. ولا نقدّر رواتب الوظائف التي لا تذكرها."] },
      { h: "ما المجاني", p: ["يمكن للجميع البحث وقراءة وصف الوظائف. ويضيف الحساب المجاني سيرة ذاتية واحدة مع تحسين بالذكاء الاصطناعي وحفظ الوظائف. أما التقديم فضمن اشتراك Pro الذي يموّل الموقع، ويفتح رابط التقديم لكل وظيفة ويضيف رسائل تقديم بالذكاء الاصطناعي وتقارير والتقديم التلقائي الذي يجهّز الطلبات لترسلها."] },
      { h: "ما الذي لا نفعله", p: ["لسنا صاحب عمل ولا وكالة توظيف ولا خدمة هجرة. ولا نكفل التأشيرات، ولا نطلب أبدًا مالًا مقابل وظيفة."] },
    ],
    jobs: "تصفّح الوظائف", help: "المساعدة والتواصل",
  },
};

type Params = { locale: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params;
  const site = await getSite();
  if (site.id !== "usa" || !isSeoLocale(locale)) return {};
  return buildPageMetadata({ site, locale, path: "/about", title: T[locale].title, description: T[locale].description });
}

export default async function AboutPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  const site = await getSite();
  if (site.id !== "usa" || !isSeoLocale(locale)) notFound();
  const t = T[locale];
  const { absoluteUrl, ui: allUi } = seoFor(site);
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd
        data={[{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: t.h1,
          description: t.description,
          url: absoluteUrl(`/${locale}/about`),
          inLanguage: locale,
          mainEntity: { "@type": "Organization", name: site.name, url: absoluteUrl("/"), logo: absoluteUrl(site.logoMark) },
        }]}
      />
      <Navbar />
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-6">
          <Breadcrumbs items={[{ name: allUi[locale].home, href: "/" }, { name: t.name }]} />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{t.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground/80">{t.intro}</p>
          {t.sections.map((s) => (
            <section key={s.h} className="mt-9">
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">{s.h}</h2>
              {s.p.map((text) => <p key={text} className="mt-3 text-base leading-relaxed text-foreground/80">{text}</p>)}
            </section>
          ))}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/jobs" className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">{t.jobs}</Link>
            <Link href="/help" className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground/80 hover:bg-sand-100">{t.help}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
