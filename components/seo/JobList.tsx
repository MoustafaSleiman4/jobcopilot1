import { Link } from "@/i18n/navigation";
import type { LiveJob } from "@/lib/seo/liveJobs";
import { jobPath } from "@/lib/seo/jobPath";

/** The list of openings on the public job pages. Jobs with a page of their own link to it. */
export default function JobList({ jobs, place }: { jobs: LiveJob[]; place?: string }) {
  return (
    <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
      {jobs.map((job) => (
        <li key={job.id} className="px-5 py-4">
          <p dir="auto" className="text-sm font-semibold text-foreground">
            {job.page ? (
              <Link href={jobPath(job)} prefetch={false} className="hover:text-emerald-700 hover:underline">
                {job.title}
              </Link>
            ) : (
              job.title
            )}
          </p>
          <p dir="auto" className="mt-0.5 text-xs text-foreground/60">
            {[job.company, place ?? job.location].filter(Boolean).join(" · ")}
          </p>
        </li>
      ))}
    </ul>
  );
}
