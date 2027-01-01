import { NextRequest, NextResponse } from "next/server";
import { SITES, type Site } from "@/lib/site/config";
import { getPublicPages, pageUrls } from "@/lib/seo/publicUrls";
import { getJobsWithPages } from "@/lib/seo/liveJobs";
import { jobPath } from "@/lib/seo/jobPath";

export const runtime = "nodejs";
export const maxDuration = 60;

// IndexNow: tells Bing (and Yandex, Seznam, Naver) which pages changed, so they
// don't have to find out by crawling. Google does not take part; it reads the
// sitemap. The key is public by design and must match public/<key>.txt.
const INDEXNOW_KEY = "a3526d689ac7f95cd43474ca10da1bfa";

async function submit(site: Site, since: number): Promise<{ submitted: number; error?: string }> {
  const pages = (await getPublicPages(site))
    .filter((p) => justMoved(site) || new Date(p.lastModified).getTime() >= since)
    .flatMap((p) => pageUrls(site, p));
  const jobs = (await getJobsWithPages(site.id, justMoved(site) ? 120 : WINDOW_DAYS)).map((job) => `${site.url}/en${jobPath(job)}`);
  const urlList = [...pages, ...jobs].slice(0, MAX_URLS);
  if (urlList.length === 0) return { submitted: 0 };

  const body = JSON.stringify({
    host: new URL(site.url).host,
    key: INDEXNOW_KEY,
    keyLocation: `${site.url}/${INDEXNOW_KEY}.txt`,
    urlList, // the protocol allows 10,000 per call; a site has around 2,000
  });
  // Bing also directly: Webmaster Tools never showed what came in through the shared address.
  const answers = await Promise.all(
    ["https://api.indexnow.org/indexnow", "https://www.bing.com/indexnow"].map(async (url) => {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body });
      // 200 = accepted, 202 = accepted while the key is being verified.
      return res.ok ? null : `${new URL(url).host} answered ${res.status}`;
    })
  );
  const error = answers.filter(Boolean).join(", ");
  return error ? { submitted: 0, error } : { submitted: urlList.length };
}

// The USA site moved to statewisejobs.com on 1 January 2027, so every one of its
// addresses is new to Bing. The first runs after that send them all, and the
// daily changes follow. Jobs come newest first; the protocol takes 10,000 a call.
const MOVED: Partial<Record<Site["id"], string>> = { usa: "2027-01-01" };
const MAX_URLS = 10_000;
const justMoved = (site: Site) => {
  const moved = MOVED[site.id];
  return !!moved && Date.now() - Date.parse(moved) < 3 * 24 * 60 * 60 * 1000;
};

// Two days, so one missed daily run doesn't lose a change.
const WINDOW_DAYS = 2;
const WINDOW_MS = WINDOW_DAYS * 24 * 60 * 60 * 1000;

export async function GET(request: NextRequest) {
  // Unlike the other crons this refuses to run without CRON_SECRET: an open
  // endpoint would let anyone submit URLs in the site's name.
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // Preview deployments share the code but must not announce anything.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ submitted: 0, skipped: "not production" });
  }

  const since = Date.now() - WINDOW_MS;
  const results = await Promise.all(
    Object.values(SITES).map(async (site) => {
      try {
        return [site.id, await submit(site, since)] as const;
      } catch (err) {
        return [site.id, { submitted: 0, error: err instanceof Error ? err.message : "failed" }] as const;
      }
    })
  );
  const failed = results.some(([, r]) => r.error);
  if (failed) console.error("[indexnow] submit failed:", JSON.stringify(results));
  return NextResponse.json(Object.fromEntries(results), { status: failed ? 502 : 200 });
}
