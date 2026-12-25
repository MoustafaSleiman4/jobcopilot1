import { revalidateTag } from "next/cache";
import { after } from "next/server";
import type { Site } from "@/lib/site/config";
import { jobsTag } from "./liveJobs";

/**
 * After an update of the jobs: drop the cached list, then open the sitemap once
 * so it is rebuilt here and not while a visitor or a search engine waits.
 */
export function refreshJobPages(site: Site) {
  revalidateTag(jobsTag(site.id), { expire: 0 });
  after(() => fetch(`${site.url}/sitemap.xml`, { cache: "no-store" }).then(() => undefined, () => undefined));
}
