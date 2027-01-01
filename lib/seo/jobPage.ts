import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SiteId } from "@/lib/site/config";
import { hasJobPage, jobIdRange } from "./jobPath";
import { cleanTitle } from "./liveJobs";

// One job with its full text, for /jobs/view/<job> on StatewiseJobs. The text
// comes from the employer's own board at request time, so a closed job turns into
// a 404 right away, which is what Google asks of job pages.

export type Salary = { min: number; max: number; currency: string; unit: "YEAR" | "HOUR" };

export type JobPage = {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: string | null;
  industry: string | null;
  postedAt: string;
  /** The job's id in our feed, for the apply button: see app/api/jobs/apply. */
  sourceJobId: string;
  html: string;
  /** schema.org employmentType, when the employer states it. */
  employmentType: string | null;
  salary: Salary | null;
};

type Details = { html: string; employmentType: string | null; salary: Salary | null };

/** Employers' HTML is untrusted: only plain text structure survives, links don't. */
function clean(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "br", "ul", "ol", "li", "strong", "b", "em", "i", "h3", "h4", "div"],
    allowedAttributes: {},
    transformTags: { h1: "h3", h2: "h3", h5: "h4", h6: "h4" },
  })
    .replace(/(?:&nbsp;|\u00a0)/g, " ")
    .replace(/<(p|div|h3|h4|li|strong|b|em|i)>\s*(?:<br \/>\s*)*<\/\1>/g, "")
    .trim();
}

const EMPLOYMENT: [RegExp, string][] = [
  [/full[\s-]*time|permanent/i, "FULL_TIME"],
  [/part[\s-]*time/i, "PART_TIME"],
  [/intern/i, "INTERN"],
  [/contract/i, "CONTRACTOR"],
  [/temp/i, "TEMPORARY"],
];
export const employmentTypeOf = (text: string | null | undefined): string | null =>
  (text && EMPLOYMENT.find(([re]) => re.test(text))?.[1]) || null;

export function salaryOf(min: unknown, max: unknown, currency: unknown, interval: string): Salary | null {
  if (typeof min !== "number" || typeof max !== "number" || min <= 0 || max < min || currency !== "USD") return null;
  const unit = /year/i.test(interval) ? "YEAR" : /hour/i.test(interval) ? "HOUR" : null;
  return unit && { min, max, currency, unit };
}

/** null = the employer took the job down. Throws when the board can't be reached. */
async function getBoardJob<T>(url: string): Promise<T | null> {
  const ask = (ms: number) => fetch(url, { cache: "no-store", signal: AbortSignal.timeout(ms) });
  // A board now and then hangs on one request and answers the next at once.
  const res = await ask(4_000).catch(() => ask(8_000));
  if (res.status === 404 || res.status === 410) return null;
  if (!res.ok) throw new Error(`job board answered ${res.status}`);
  return (await res.json()) as T;
}

const unescapeHtml = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

async function greenhouse(board: string, id: string): Promise<Details | null> {
  const job = await getBoardJob<{
    content?: string;
    pay_input_ranges?: { min_cents?: number; max_cents?: number; currency_type?: string; title?: string }[];
  }>(`https://boards-api.greenhouse.io/v1/boards/${board}/jobs/${id}?pay_transparency=true`);
  if (!job?.content) return null;
  // Several ranges mean several places or levels: which one applies isn't ours to say.
  const range = job.pay_input_ranges?.length === 1 ? job.pay_input_ranges[0] : null;
  const min = (range?.min_cents ?? 0) / 100;
  const max = (range?.max_cents ?? 0) / 100;
  // Greenhouse doesn't name the period; these two bands can't be confused.
  const interval = min >= 20_000 ? "year" : min >= 7 && max <= 300 ? "hour" : "";
  return { html: clean(unescapeHtml(job.content)), employmentType: null, salary: salaryOf(min, max, range?.currency_type, interval) };
}

async function lever(board: string, id: string): Promise<Details | null> {
  const job = await getBoardJob<{
    description?: string;
    additional?: string;
    salaryDescription?: string;
    lists?: { text?: string; content?: string }[];
    categories?: { commitment?: string };
    salaryRange?: { min?: number; max?: number; currency?: string; interval?: string };
  }>(`https://api.lever.co/v0/postings/${board}/${id}`);
  if (!job) return null;
  const html = [
    job.description,
    ...(job.lists ?? []).map((l) => `<h3>${l.text ?? ""}</h3><ul>${l.content ?? ""}</ul>`),
    job.salaryDescription,
    job.additional,
  ].join("");
  const s = job.salaryRange;
  return {
    html: clean(html),
    employmentType: employmentTypeOf(job.categories?.commitment),
    salary: salaryOf(s?.min, s?.max, s?.currency, s?.interval ?? ""),
  };
}

async function stored(applyUrl: string): Promise<Details | null> {
  const { data, error } = await createAdminClient()
    .from("job_details").select("html,employment_type,salary").eq("apply_url", applyUrl).maybeSingle();
  if (error) throw new Error(`job details query failed: ${error.message}`);
  return data && { html: clean(data.html), employmentType: data.employment_type, salary: data.salary as Salary | null };
}

async function details(sourceJobId: string, applyUrl: string): Promise<Details | null> {
  // usa-gh-<board>-<number>, usa-lv-<board>-<uuid>: see lib/usaJobCrawler.ts.
  const gh = /^usa-gh-(.+)-(\d+)$/.exec(sourceJobId);
  if (gh) return greenhouse(gh[1], gh[2]);
  const lv = /^usa-lv-(.+)-([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/.exec(sourceJobId);
  if (lv) return lever(lv[1], lv[2]);
  return stored(applyUrl);
}

/** null when there is no such job (any more). Shared by the page and its metadata. */
export const getJobPage = cache(async (site: SiteId, slug: string): Promise<JobPage | null> => {
  const range = jobIdRange(slug);
  if (!range || site !== "usa") return null;
  const { data: row, error } = await createAdminClient()
    .from("retrieved_jobs")
    .select("id,title,company,location,work_type,industry,created_at,apply_url,source,source_job_id")
    .eq("site", site)
    .gte("id", range[0])
    .lte("id", range[1])
    .gt("expires_at", new Date().toISOString())
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(`job query failed: ${error.message}`);
  if (!row || !hasJobPage(site, row.source)) return null;
  const more = await details(row.source_job_id, row.apply_url);
  // A few words are not a job page.
  if (!more || more.html.length < 300) return null;
  return {
    id: row.id, title: cleanTitle(row.title), company: row.company, location: row.location,
    workType: row.work_type, industry: row.industry, postedAt: row.created_at, sourceJobId: row.source_job_id,
    ...more,
  };
});
