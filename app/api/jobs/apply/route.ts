import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getMember } from "@/lib/supabase/member";
import { getSite } from "@/lib/site/server";
import { FREE_CAN_APPLY, PRO_TO_APPLY } from "@/lib/freePlan";
import { jobPath } from "@/lib/seo/jobPath";

export const runtime = "nodejs";

// The apply buttons on StatewiseJobs' public job pages come through here: Pro
// members go on to the employer's own page, free members to the Pro plan, guests
// to sign up. The employer's address is never in a page's code.
export async function GET(request: NextRequest) {
  const site = await getSite();
  const sourceId = request.nextUrl.searchParams.get("job") ?? "";
  const locale = request.nextUrl.searchParams.get("l") === "ar" ? "ar" : "en";
  const go = (path: string) => NextResponse.redirect(`${site.url}/${locale}${path}`, { status: 303, headers: { "Cache-Control": "no-store" } });
  if (site.id !== "usa" || !sourceId || sourceId.length > 300) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const admin = createAdminClient();
  const { data: job, error } = await admin
    .from("retrieved_jobs").select("id,title,company,apply_url")
    .eq("site", site.id).eq("source_job_id", sourceId).gt("expires_at", new Date().toISOString()).limit(1).maybeSingle();
  if (error) return NextResponse.json({ error: "Please try again in a moment." }, { status: 503 });
  if (!job || !/^https?:\/\//i.test(job.apply_url)) return go("/jobs");

  const member = await getMember();
  if (!member) return go(`/signup?next=${jobPath({ id: job.id, title: job.title, company: job.company })}`);

  if (member.plan !== "pro" && !FREE_CAN_APPLY) return go(PRO_TO_APPLY);
  return NextResponse.redirect(job.apply_url, { status: 303, headers: { "Cache-Control": "no-store", "Referrer-Policy": "origin" } });
}
