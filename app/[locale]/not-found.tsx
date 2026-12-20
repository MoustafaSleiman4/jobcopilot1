import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "404", robots: { index: false, follow: true } };

const COPY = {
  en: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has moved. Try one of these instead.",
    home: "Go to the homepage",
    jobs: "Browse jobs by country",
    guides: "Read career guides",
  },
  ar: {
    title: "الصفحة غير موجودة",
    body: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها. جرّب أحد الروابط التالية.",
    home: "العودة إلى الصفحة الرئيسية",
    jobs: "تصفّح الوظائف حسب الدولة",
    guides: "اقرأ أدلة التوظيف",
  },
} as const;

export default async function NotFound() {
  const locale = await getLocale();
  const c = COPY[locale === "ar" ? "ar" : "en"];
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-6 py-20 text-center">
        <div className="max-w-md">
          <p className="text-5xl font-extrabold text-emerald-600">404</p>
          <h1 className="mt-4 text-2xl font-bold text-foreground">{c.title}</h1>
          <p className="mt-2 text-sm text-foreground/70">{c.body}</p>
          <ul className="mt-6 space-y-2 text-sm font-semibold text-emerald-700">
            <li><Link href="/" className="hover:underline">{c.home}</Link></li>
            <li><Link href="/jobs" className="hover:underline">{c.jobs}</Link></li>
            <li><Link href="/guides" className="hover:underline">{c.guides}</Link></li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
