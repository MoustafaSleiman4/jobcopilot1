/**
 * Whether a free StatewiseJobs member can apply, or only Pro. Same rule as GulfJobCopilot: only Pro.
 * While it is false, job pages carry no JobPosting data and Google's Indexing API gets no
 * new jobs (only closed ones): Google bans job postings that applicants have to pay for.
 * Job Search strips the link for everyone but Pro in app/api/jobs/search. The texts in messages/usa, lib/seo/usa and UsaFeatures say the same and need to change with it.
 */
export const FREE_CAN_APPLY: boolean = false;

/** The address every apply button on StatewiseJobs' public job pages leads to. */
export const applyHref = (sourceJobId: string, locale: string) =>
  `/api/jobs/apply?job=${encodeURIComponent(sourceJobId)}&l=${locale === "ar" ? "ar" : "en"}`;

/** Where a free member who wants to apply is sent. */
export const PRO_TO_APPLY = "/pricing?limit=apply";
