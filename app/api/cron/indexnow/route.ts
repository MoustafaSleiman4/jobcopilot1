import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/lib/seo/site";
import { getPublicPages, pageUrls } from "@/lib/seo/publicUrls";

export const runtime = "nodejs";
export const maxDuration = 60;

// IndexNow: tells Bing (and Yandex, Seznam, Naver) which pages changed, so they
// don't have to find out by crawling. Google does not take part; it reads the
// sitemap. The key is public by design and must match public/<key>.txt.
const INDEXNOW_KEY = "a3526d689ac7f95cd43474ca10da1bfa";

// Two days, so one missed daily run doesn't lose a change.
const WINDOW_MS = 2 * 24 * 60 * 60 * 1000;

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

  try {
    const since = Date.now() - WINDOW_MS;
    const urlList = (await getPublicPages())
      .filter((p) => new Date(p.lastModified).getTime() >= since)
      .flatMap((p) => pageUrls(p.path));
    if (urlList.length === 0) return NextResponse.json({ submitted: 0 });

    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList, // the protocol allows 10,000 per call; the site has well under 1,000
      }),
    });
    // 200 = accepted, 202 = accepted while the key is being verified.
    if (!res.ok) {
      return NextResponse.json({ error: `IndexNow answered ${res.status}` }, { status: 502 });
    }
    return NextResponse.json({ submitted: urlList.length, status: res.status });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "IndexNow failed" }, { status: 500 });
  }
}
