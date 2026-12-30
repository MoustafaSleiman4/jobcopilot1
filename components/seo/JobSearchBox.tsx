import { MapPin, Search } from "lucide-react";
import { US_STATE_NAMES } from "@/lib/usLocations";
import type { SeoLocale } from "@/lib/seo/site";

const T = {
  en: { what: "Job title, skill or company", where: "City or state", whatLabel: "What", whereLabel: "Where", go: "Search jobs" },
  ar: { what: "المسمى الوظيفي أو المهارة أو الشركة", where: "المدينة أو الولاية", whatLabel: "ماذا", whereLabel: "أين", go: "ابحث عن وظائف" },
};

/** What and where. A plain form, so it works before (and without) any script. */
export default function JobSearchBox({ locale, q = "", location = "", remote = false, className = "" }: {
  locale: SeoLocale;
  q?: string;
  location?: string;
  remote?: boolean;
  className?: string;
}) {
  const t = T[locale];
  const field = "w-full bg-transparent py-3 text-base text-foreground placeholder:text-foreground/50 focus:outline-none";
  const cell = "flex flex-1 items-center gap-2.5 px-4";
  return (
    <form
      action={`/${locale}/jobs/search`}
      role="search"
      className={`flex flex-col rounded-2xl border border-border bg-surface text-start shadow-sm focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 sm:flex-row sm:items-center sm:rounded-full sm:p-1.5 ${className}`}
    >
      <label className={cell}>
        <Search size={18} className="flex-none text-emerald-600" aria-hidden="true" />
        <span className="sr-only">{t.whatLabel}</span>
        <input type="search" name="q" defaultValue={q} maxLength={80} placeholder={t.what} enterKeyHint="search" autoComplete="off" className={field} />
      </label>
      <label className={`${cell} border-t border-border sm:border-s sm:border-t-0`}>
        <MapPin size={18} className="flex-none text-emerald-600" aria-hidden="true" />
        <span className="sr-only">{t.whereLabel}</span>
        <input type="text" name="l" defaultValue={location} maxLength={80} placeholder={t.where} list="us-states" enterKeyHint="search" autoComplete="off" className={field} />
      </label>
      <datalist id="us-states">
        {US_STATE_NAMES.map((s) => <option key={s} value={s} />)}
      </datalist>
      {remote && <input type="hidden" name="remote" value="1" />}
      <button type="submit" className="m-1.5 rounded-xl bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-700 sm:m-0 sm:rounded-full">
        {t.go}
      </button>
    </form>
  );
}
