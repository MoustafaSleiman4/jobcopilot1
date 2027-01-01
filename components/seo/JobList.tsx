import { getLocale } from "next-intl/server";
import { Building2, CalendarDays, ChevronRight, MapPin, Wallet } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { LiveJob } from "@/lib/seo/liveJobs";
import { jobPath } from "@/lib/seo/jobPath";
import { getPayByJob, payLabel } from "@/lib/seo/jobPay";
import { getSite } from "@/lib/site/server";

const T = {
  en: { remote: "Remote", hybrid: "Hybrid", today: "Today", yesterday: "Yesterday", ago: (n: number) => `${n} days ago` },
  ar: { remote: "عن بُعد", hybrid: "هجين", today: "اليوم", yesterday: "أمس", ago: (n: number) => (n <= 10 ? `قبل ${n} أيام` : `قبل ${n} يومًا`) },
};

/** How long ago the employer posted it. Older than a month says nothing useful, so it is left out. */
function posted(iso: string, t: (typeof T)["en"], now: number): string | null {
  const days = Math.floor((now - Date.parse(iso)) / 86_400_000);
  if (!(days <= 30)) return null;
  return days <= 0 ? t.today : days === 1 ? t.yesterday : t.ago(days);
}

const placeText = (location: string) => {
  const places = location.split(" | ");
  return places.length > 2 ? `${places.slice(0, 2).join(" · ")} +${places.length - 2}` : places.join(" · ");
};

/** The list of openings on the public job pages. Jobs with a page of their own link to it. */
export default async function JobList({ jobs, place }: { jobs: LiveJob[]; place?: string }) {
  const locale = (await getLocale()) === "ar" ? "ar" : "en";
  const t = T[locale];
  const pay = await getPayByJob((await getSite()).id);
  // Rendered on the server once per request.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  return (
    <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
      {jobs.map((job) => {
        // Only a job with its own page has its real place and posting date.
        const where = job.page && job.location ? placeText(job.location) : place ?? job.location;
        const when = job.page ? posted(job.createdAt, t, now) : null;
        const type = job.workType === "remote" || job.workType === "hybrid" ? t[job.workType] : null;
        return (
          <li key={job.id} className={`relative flex items-center gap-3 px-5 py-4 ${job.page ? "transition-colors hover:bg-emerald-50/60" : ""}`}>
            <div className="min-w-0 flex-1">
              <p dir="auto" className="text-base font-semibold text-foreground">
                {job.page ? (
                  // The whole row is the link: easier to hit on a phone.
                  <Link href={jobPath(job)} className="after:absolute after:inset-0 hover:text-emerald-700">
                    {job.title}
                  </Link>
                ) : (
                  job.title
                )}
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground/65">
                {job.company && <span dir="auto" className="flex items-center gap-1.5"><Building2 size={14} aria-hidden="true" />{job.company}</span>}
                {where && <span dir="auto" className="flex items-center gap-1.5"><MapPin size={14} aria-hidden="true" />{where}</span>}
                {when && <span className="flex items-center gap-1.5"><CalendarDays size={14} aria-hidden="true" />{when}</span>}
                {pay[job.id] && <span className="flex items-center gap-1.5 font-medium text-foreground/80"><Wallet size={14} aria-hidden="true" /><bdi>{payLabel(pay[job.id], locale)}</bdi></span>}
                {type && <span className="rounded-full bg-gold-50 px-2.5 py-0.5 text-xs font-semibold text-gold-600">{type}</span>}
              </p>
            </div>
            {job.page && <ChevronRight size={18} className="flex-none text-foreground/30 rtl:rotate-180" aria-hidden="true" />}
          </li>
        );
      })}
    </ul>
  );
}
