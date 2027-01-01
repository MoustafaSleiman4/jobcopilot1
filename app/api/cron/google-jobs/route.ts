import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { FREE_CAN_APPLY } from "@/lib/freePlan";
import { DAILY_LIMIT, accessToken, indexingAccount, notify, verifyOwnership } from "@/lib/googleIndexing";
import { getJobsWithPages } from "@/lib/seo/liveJobs";
import { jobPath } from "@/lib/seo/jobPath";
import { SITES } from "@/lib/site/config";

export const runtime = "nodejs";
export const maxDuration = 300;

// Daily, after the USA jobs were updated: tells Google which job pages closed and
// which are new. Closed ones go first, since a dead job in Google's results costs
// more trust than a new one gains, but never use more than their share.
const MAX_REMOVED = 80;
/** Older adverts are usually found through the sitemap already, or evergreen. */
const NEW_WITHIN_DAYS = 45;
/** So one employer with a big update doesn't take the whole day's limit. */
const MAX_PER_COMPANY = 8;
const AT_ONCE = 5;
const OWNER_EMAILS = ["moustafa_sleiman@hotmail.com", "moustafa_sleiman1@hotmail.com"];

type Notice = { id: string; url: string };

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const isCron = !!cronSecret && request.headers.get("authorization") === `Bearer ${cronSecret}`;
  if (!isCron && !(await isOwner())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ skipped: "not production" });
  }

  try {
    const account = indexingAccount();
    if (!account) return NextResponse.json({ skipped: "GOOGLE_INDEXING_KEY is not set" });

    const admin = createAdminClient();
    const site = SITES.usa;

    // What a run earlier today already used. The limit follows Pacific time; a
    // rolling day is stricter and needs no calendar.
    const dayAgo = new Date(Date.now() - 23 * 3_600_000).toISOString();
    const [sentToday, removedToday, sentRows] = await Promise.all([
      admin.from("google_job_notices").select("job_id", { count: "exact", head: true }).gte("sent_at", dayAgo),
      admin.from("google_job_notices").select("job_id", { count: "exact", head: true }).gte("removed_at", dayAgo),
      allNotices(admin),
    ]);
    if (sentToday.error || removedToday.error) throw new Error("could not read google_job_notices");
    let left = DAILY_LIMIT - (sentToday.count ?? 0) - (removedToday.count ?? 0);

    const live = await liveJobIds(admin);
    // Google is told about pages of the current address only. Jobs announced at an
    // earlier one redirect here and are announced again.
    const here = sentRows.filter((r) => r.url.startsWith(`${site.url}/`));
    const closed = here.filter((r) => !r.removed && !live.has(r.id)).slice(0, Math.min(MAX_REMOVED, Math.max(0, left)));
    const known = new Set(here.map((r) => r.id));
    const perCompany = new Map<string, number>();
    // New jobs are announced only while their pages carry JobPosting data (lib/freePlan.ts).
    const fresh = (FREE_CAN_APPLY ? await getJobsWithPages(site.id, NEW_WITHIN_DAYS) : [])
      .filter((job) => {
        if (known.has(job.id) || !live.has(job.id)) return false;
        const n = perCompany.get(job.company ?? "") ?? 0;
        perCompany.set(job.company ?? "", n + 1);
        return n < MAX_PER_COMPANY;
      })
      .map((job) => ({ id: job.id, url: `${site.url}/en${jobPath(job)}` }));

    const token = await accessToken(account);
    if (here.length === 0) await verifyOwnership(token, site.url); // first run at this address only
    const removed = await send(closed, async (n) => {
      await notify(token, n.url, "URL_DELETED");
      await admin.from("google_job_notices").update({ removed_at: new Date().toISOString() }).eq("job_id", n.id);
    });
    left -= removed.done;
    const added = removed.error
      ? { done: 0 }
      : await send(fresh.slice(0, Math.max(0, left)), async (n) => {
          await notify(token, n.url, "URL_UPDATED");
          await admin.from("google_job_notices").upsert({ job_id: n.id, url: n.url, sent_at: new Date().toISOString(), removed_at: null });
        });

    const error = removed.error ?? ("error" in added ? added.error : undefined);
    const result = { added: added.done, removed: removed.done, waiting: Math.max(0, fresh.length - added.done), ...(error && { error }) };
    if (error) console.error("[google-jobs]", JSON.stringify(result));
    return NextResponse.json(result, { status: error ? 502 : 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "failed";
    console.error("[google-jobs]", message);
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

/** The site's owner, signed in, may start a run by opening the link. The daily limit still holds. */
async function isOwner(): Promise<boolean> {
  try {
    const { data } = await (await createClient()).auth.getUser();
    return !!data.user?.email_confirmed_at && OWNER_EMAILS.includes(data.user.email ?? "");
  } catch {
    return false;
  }
}

/** A few at a time, stopping at the first refusal: the next ones would be refused for the same reason. */
async function send(notices: Notice[], one: (n: Notice) => Promise<void>): Promise<{ done: number; error?: string }> {
  let done = 0;
  for (let i = 0; i < notices.length; i += AT_ONCE) {
    const results = await Promise.allSettled(notices.slice(i, i + AT_ONCE).map(one));
    done += results.filter((r) => r.status === "fulfilled").length;
    const failed = results.find((r) => r.status === "rejected");
    if (failed) return { done, error: failed.reason instanceof Error ? failed.reason.message : "failed" };
  }
  return { done };
}

type Admin = ReturnType<typeof createAdminClient>;

async function allNotices(admin: Admin): Promise<(Notice & { removed: boolean })[]> {
  const rows: (Notice & { removed: boolean })[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await admin.from("google_job_notices").select("job_id,url,removed_at").order("job_id").range(from, from + 999);
    if (error || !data) throw new Error("could not read google_job_notices");
    rows.push(...data.map((r) => ({ id: r.job_id as string, url: r.url as string, removed: !!r.removed_at })));
    if (data.length < 1000) return rows;
  }
}

/** Straight from the table, not the cached list: a job wrongly taken for closed would be pulled from Google. */
async function liveJobIds(admin: Admin): Promise<Set<string>> {
  const ids = new Set<string>();
  const now = new Date().toISOString();
  for (let from = 0; ; from += 1000) {
    const { data, error } = await admin
      .from("retrieved_jobs").select("id").eq("site", "usa").gt("expires_at", now).order("id").range(from, from + 999);
    if (error || !data) throw new Error("could not read the live jobs");
    data.forEach((r) => ids.add(r.id as string));
    if (data.length < 1000) break;
  }
  // An empty list means something broke, not that every job in the country closed.
  if (ids.size < 1000) throw new Error(`only ${ids.size} live jobs, not touching Google`);
  return ids;
}
