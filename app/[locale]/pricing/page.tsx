import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getSite } from "@/lib/site/server";
import { buildPageMetadata, type SeoLocale } from "@/lib/seo/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingCards from "@/components/PricingCards";

// Without this, the page silently inherited the root layout's homepage
// title/description/canonical unchanged — every public page showed the same
// "Your AI copilot for landing the next job" title in search results, and
// worse, the layout's canonical (hardcoded to `/${locale}`, the homepage)
// told Google this page's canonical URL was the homepage, not itself. That's
// a textbook "duplicate content, Google chose a different canonical" signal
// that can keep a page out of the index entirely — fixed here and on every
// other public page (login/signup/forgot-password/reset-password) by giving
// each one its own title, description, canonical and OG url.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.pricing" });
  return buildPageMetadata({
    site: await getSite(),
    locale: locale as SeoLocale,
    path: "/pricing",
    title: t("title"),
    description: t("description"),
  });
}

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ limit?: string }> }) {
  const site = await getSite();
  const proToApply = site.id === "usa" && (await searchParams).limit === "apply";
  const t = await getTranslations("pricing");
  const locale = await getLocale();

  // Offer-level structured data (separate from the homepage's
  // SoftwareApplication card) so a pricing-intent search ("gulfjobcopilot
  // price", "gulfjobcopilot cost") has a chance at a rich result showing the
  // actual $0/$9.99/$99.90 tiers instead of just a plain link.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: site.name,
    url: `${site.url}/${locale}/pricing`,
    description: t("subtitle"),
    brand: { "@type": "Brand", name: site.name },
    offers: [
      { "@type": "Offer", name: t("free.name"), price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: `${t("pro.name")} monthly`, price: "9.99", priceCurrency: "USD" },
      { "@type": "Offer", name: `${t("pro.name")} yearly`, price: "99.90", priceCurrency: "USD" },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1 py-20">
        {proToApply && (
          <div role="status" className="mx-auto mb-10 max-w-2xl px-6">
            <div className="rounded-2xl border-2 border-gold-400 bg-gold-50 p-5 text-center">
              <p className="text-lg font-bold text-foreground">
                {locale === "ar" ? "التقديم على الوظائف ضمن اشتراك Pro" : "Applying to jobs is part of Pro"}
              </p>
              <p className="mt-1 text-sm text-foreground/75">
                {locale === "ar"
                  ? "اشترك لفتح رابط التقديم لكل وظيفة دون حد يومي، ودع التقديم التلقائي يكتب رسائل التقديم ويجهّز طلباتك."
                  : "Go Pro to open the application link for every job, with no daily limit, and let Auto Apply write your cover letters and prepare your applications."}
              </p>
            </div>
          </div>
        )}
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
            {t("eyebrow")}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-foreground">{t("title")}</h1>
          <p className="mt-3 text-foreground/60">{t("subtitle")}</p>
        </div>
        <div className="mt-14 px-6">
          <PricingCards />
        </div>
      </main>
      <Footer />
    </div>
  );
}
