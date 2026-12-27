import { getSite } from "@/lib/site/server";
import { getJobsWithPages } from "@/lib/seo/liveJobs";
import { jobPath } from "@/lib/seo/jobPath";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// The job pages, apart from sitemap.xml so Search Console reports on them
// separately. English only: that is the version each job page names as canonical.
// Older jobs keep their pages but aren't announced; most are evergreen adverts.
const MAX_AGE_DAYS = 120;

export async function GET() {
  const site = await getSite();
  if (site.id !== "usa") return new Response("Not found", { status: 404 });
  const urls = (await getJobsWithPages(site.id, MAX_AGE_DAYS)).map(
    (job) => `<url><loc>${site.url}/en${jobPath(job)}</loc><lastmod>${new Date(job.createdAt).toISOString()}</lastmod></url>`
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
}
