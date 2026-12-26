import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { refreshJobPages } from "@/lib/seo/refreshJobPages";
import { SITES } from "@/lib/site/config";
import { crawlUsaJobs } from "@/lib/usaJobCrawler";

export const runtime = "nodejs";
export const maxDuration = 300;

// Daily (vercel.json). A signed-in AmericaJobCopilot visitor also triggers it
// through /api/jobs/refresh-cache when the last crawl is stale.
export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await crawlUsaJobs(createAdminClient(), { daily: true });
  if (result.crawled) refreshJobPages(SITES.usa);
  return NextResponse.json(result, { status: result.crawled || result.reason.startsWith("already") ? 200 : 502 });
}
