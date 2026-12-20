import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

// Live, real numbers for the public "Jobs in <place>" pages — so each page has
// genuinely fresh, place-specific content that changes as the jobs feed does,
// instead of static copy that never moves. Same data source and "still-fresh"
// filter as lib/homeStats.ts (retrieved_jobs has RLS on with no policies, so
// this uses the server-only admin client; read-only SELECTs, nothing written).
//
// Only title / company / location / work type / industry are exposed. The
// apply URL is never sent to the page: applying is a Pro feature, and linking
// straight out would also skip the app.
//
// Results are cached for an hour (unstable_cache), so a burst of crawler hits
// costs one query per place per hour rather than one per request.

export type LiveJob = {
  id: string;
  title: string;
  company: string | null;
  location: string | null;
  workType: string | null;
  industry: string | null;
};

export type PlaceJobs = {
  total: number;
  jobs: LiveJob[];
  industries: { name: string; count: number }[];
};

const LATEST_LIMIT = 8;
const SCAN_LIMIT = 1000; // rows scanned to build the industry breakdown

async function fetchPlaceJobs(terms: string[]): Promise<PlaceJobs | null> {
  try {
    const admin = createAdminClient();
    const filter = terms.map((t) => `location.ilike.${t.replace(/%/g, "*")}`).join(",");
    const { data, count, error } = await admin
      .from("retrieved_jobs")
      .select("id,title,company,location,work_type,industry", { count: "exact" })
      .gt("expires_at", new Date().toISOString())
      .or(filter)
      .order("created_at", { ascending: false })
      .limit(SCAN_LIMIT);

    if (error || !data) return null;

    const byIndustry = new Map<string, number>();
    for (const row of data) {
      const name = (row.industry as string | null)?.trim();
      if (!name || name.toLowerCase() === "other") continue;
      byIndustry.set(name, (byIndustry.get(name) ?? 0) + 1);
    }

    return {
      total: count ?? data.length,
      jobs: data.slice(0, LATEST_LIMIT).map((row) => ({
        id: row.id as string,
        title: row.title as string,
        company: (row.company as string | null) ?? null,
        location: (row.location as string | null) ?? null,
        workType: (row.work_type as string | null) ?? null,
        industry: (row.industry as string | null) ?? null,
      })),
      industries: [...byIndustry.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name, n]) => ({ name, count: n })),
    };
  } catch {
    // Supabase / service-role key not configured here (e.g. local dev, CI
    // build): the page just omits the live block.
    return null;
  }
}

export async function getPlaceJobs(slug: string, terms: string[]): Promise<PlaceJobs | null> {
  const cached = unstable_cache(() => fetchPlaceJobs(terms), ["seo-place-jobs", slug], {
    revalidate: 3600,
  });
  return cached();
}
