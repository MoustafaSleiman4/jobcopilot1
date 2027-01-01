import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SiteId } from "@/lib/site/config";
import type { Salary } from "./jobPage";
import { jobsTag } from "./liveJobs";

// The pay range employers state, for the job lists of AmericaJobCopilot. Only
// jobs whose details are stored (Ashby boards) have one here. It is shown per job
// and never averaged: those employers are mostly well-funded tech companies, so a
// "typical salary" made from them would mislead.

type Pay = [min: number, max: number, unit: Salary["unit"]];
type PayByJob = Record<string, Pay>;

const PAGE = 1000;
const MEMORY_MS = 15 * 60_000;
let memory: { at: number; pay: PayByJob } | null = null;

// Throws on a failed query, so that a failure is never cached.
async function readPay(): Promise<PayByJob> {
  const admin = createAdminClient();
  const byUrl = new Map<string, Salary>();
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await admin
      .from("job_details").select("apply_url,salary").not("salary", "is", null).order("apply_url").range(from, from + PAGE - 1);
    if (error || !data) throw new Error(`job pay query failed: ${error?.message ?? "no data"}`);
    for (const row of data) byUrl.set(row.apply_url as string, row.salary as Salary);
    if (data.length < PAGE) break;
  }
  const pay: PayByJob = {};
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await admin
      .from("retrieved_jobs").select("id,apply_url").eq("site", "usa").eq("source", "ashby")
      .gt("expires_at", new Date().toISOString()).order("id").range(from, from + PAGE - 1);
    if (error || !data) throw new Error(`job pay query failed: ${error?.message ?? "no data"}`);
    for (const row of data) {
      const s = byUrl.get(row.apply_url as string);
      if (s && s.currency === "USD") pay[row.id as string] = [s.min, s.max, s.unit];
    }
    if (data.length < PAGE) break;
  }
  return pay;
}

const cachedPay = unstable_cache(readPay, ["seo-job-pay-v1"], { revalidate: 6 * 3600, tags: [jobsTag("usa")] });

/** Stated pay by job id. Empty where there is none, or when it can't be read: it is an extra. */
export async function getPayByJob(site: SiteId): Promise<PayByJob> {
  if (site !== "usa" || !process.env.SUPABASE_SERVICE_ROLE_KEY) return {};
  if (memory && Date.now() - memory.at < MEMORY_MS) return memory.pay;
  try {
    const pay = await cachedPay();
    memory = { at: Date.now(), pay };
    return pay;
  } catch {
    return {};
  }
}

const short = (n: number) => (n >= 10_000 ? `$${Math.round(n / 1000)}K` : `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`);

/** "$120K – $150K a year" */
export function payLabel([min, max, unit]: Pay, locale: "en" | "ar"): string {
  const per = locale === "ar" ? { YEAR: "سنويًا", HOUR: "في الساعة" } : { YEAR: "a year", HOUR: "an hour" };
  const range = short(min) === short(max) ? short(min) : `${short(min)} – ${short(max)}`;
  return `${range} ${per[unit]}`;
}
