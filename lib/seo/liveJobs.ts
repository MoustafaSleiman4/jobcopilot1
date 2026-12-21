import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { PLACES, getPlace, type Place } from "./places";
import { ALL_CATEGORIES, MIN_COMBO_JOBS, jobMatches, type Category } from "./categories";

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
  /** Employers with the most open roles among the scanned jobs. */
  companies: { name: string; count: number }[];
  remote: number;
  hybrid: number;
  scanned: number;
};

const LATEST_LIMIT = 20;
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

    const byCompany = new Map<string, number>();
    let remote = 0;
    let hybrid = 0;
    for (const row of data) {
      const company = (row.company as string | null)?.trim();
      if (company && company.length > 1 && company.length < 60 && !/confidential/i.test(company)) {
        byCompany.set(company, (byCompany.get(company) ?? 0) + 1);
      }
      if (row.work_type === "remote") remote++;
      else if (row.work_type === "hybrid") hybrid++;
    }

    return {
      total: count ?? data.length,
      companies: [...byCompany.entries()]
        .filter(([, n]) => n >= 2)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, n]) => ({ name, count: n })),
      remote,
      hybrid,
      scanned: data.length,
      jobs: data.slice(0, LATEST_LIMIT).map((row) => ({
        id: row.id as string,
        title: cleanTitle(row.title as string),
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

// ---------------------------------------------------------------------------
// "<field> jobs in <place>" support. One cached pass over the fresh jobs feed
// (title/company/location/industry only), matched to places in memory, so the
// sitemap and every combined page share a single query per hour instead of one
// per place x field.
// ---------------------------------------------------------------------------

const MAX_INDEX_ROWS = 4000;

/** Some scraped titles carry encoding debris ("Â ", stray control chars). */
function cleanTitle(raw: string): string {
  return raw.replace(/[\u00c2\u00c3][\u00a0\s]?/g, "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim();
}

async function fetchFreshIndex(): Promise<LiveJob[] | null> {
  try {
    const admin = createAdminClient();
    const now = new Date().toISOString();
    const rows: LiveJob[] = [];
    for (let from = 0; from < MAX_INDEX_ROWS; from += 1000) {
      const { data, error } = await admin
        .from("retrieved_jobs")
        .select("id,title,company,location,work_type,industry")
        .gt("expires_at", now)
        .order("created_at", { ascending: false })
        .range(from, from + 999);
      if (error || !data) return rows.length ? rows : null;
      for (const r of data) {
        rows.push({
          id: r.id as string,
          title: cleanTitle(r.title as string),
          company: (r.company as string | null) ?? null,
          location: (r.location as string | null) ?? null,
          workType: (r.work_type as string | null) ?? null,
          industry: (r.industry as string | null) ?? null,
        });
      }
      if (data.length < 1000) break;
    }
    return rows;
  } catch {
    return null;
  }
}

const getFreshIndex = unstable_cache(fetchFreshIndex, ["seo-fresh-index"], { revalidate: 3600 });

/** Compile the same ILIKE patterns used in SQL (only % wildcards) to a regex. */
function termsToRegex(terms: string[]): RegExp {
  const parts = terms.map(
    (t) => "^" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*") + "$"
  );
  return new RegExp(parts.join("|"), "i");
}

export type ComboJobs = { total: number; jobs: LiveJob[] };

function matchPlace(rows: LiveJob[], place: Place): LiveJob[] {
  const re = termsToRegex(place.terms);
  return rows.filter((r) => r.location && re.test(r.location));
}

export async function getComboJobs(placeSlug: string, categorySlug: string): Promise<ComboJobs | null> {
  const place = getPlace(placeSlug);
  const category = ALL_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!place || !category) return null;
  const rows = await getFreshIndex();
  if (!rows) return null;
  const jobs = matchPlace(rows, place).filter((r) => jobMatches(category, r));
  return { total: jobs.length, jobs: jobs.slice(0, 20) };
}

/** All (place, category) pairs with enough live jobs to deserve their own page. */
export async function getIndexableCombos(): Promise<{ place: Place; category: Category; total: number }[]> {
  const rows = await getFreshIndex();
  if (!rows) return [];
  const out: { place: Place; category: Category; total: number }[] = [];
  for (const place of PLACES) {
    const inPlace = matchPlace(rows, place);
    for (const category of ALL_CATEGORIES) {
      const total = inPlace.filter((r) => jobMatches(category, r)).length;
      if (total >= MIN_COMBO_JOBS) out.push({ place, category, total });
    }
  }
  return out;
}

// Region-wide ("Engineer jobs in the Gulf & Middle East") pages: every fresh job
// matching the field / role, regardless of place.
export async function getRegionJobs(categorySlug: string): Promise<ComboJobs | null> {
  const category = ALL_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!category) return null;
  const rows = await getFreshIndex();
  if (!rows) return null;
  const jobs = rows.filter((r) => jobMatches(category, r));
  return { total: jobs.length, jobs: jobs.slice(0, 20) };
}

export async function getIndexableRegionPages(): Promise<{ category: Category; total: number }[]> {
  const rows = await getFreshIndex();
  if (!rows) return [];
  const out: { category: Category; total: number }[] = [];
  for (const category of ALL_CATEGORIES) {
    const total = rows.filter((r) => jobMatches(category, r)).length;
    if (total >= MIN_COMBO_JOBS) out.push({ category, total });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Market snapshot: aggregate counts over the whole fresh feed, for the
// /jobs/market page. Only counts and employer / field names are exposed.
// ---------------------------------------------------------------------------

export type MarketSnapshot = {
  total: number;
  byCountry: { slug: string; count: number }[];
  byCity: { slug: string; count: number }[];
  byField: { slug: string; count: number }[];
  byRole: { slug: string; count: number }[];
  companies: { name: string; count: number }[];
  remote: number;
  hybrid: number;
};

export async function getMarketSnapshot(): Promise<MarketSnapshot | null> {
  const rows = await getFreshIndex();
  if (!rows || rows.length < 50) return null;

  const count = (list: { slug: string; n: number }[]) =>
    list.filter((x) => x.n > 0).sort((a, b) => b.n - a.n);

  const placeCounts = PLACES.map((p) => ({ slug: p.slug, kind: p.kind, n: matchPlace(rows, p).length }));
  const catCounts = ALL_CATEGORIES.map((c) => ({
    slug: c.slug,
    isField: !!c.industry,
    isRole: !!c.titleRe,
    n: rows.filter((r) => jobMatches(c, r)).length,
  }));

  const byCompany = new Map<string, number>();
  for (const r of rows) {
    const name = r.company?.trim();
    if (name && name.length > 1 && name.length < 60 && !/confidential/i.test(name)) {
      byCompany.set(name, (byCompany.get(name) ?? 0) + 1);
    }
  }

  return {
    total: rows.length,
    byCountry: count(placeCounts.filter((p) => p.kind === "country")).slice(0, 9).map((x) => ({ slug: x.slug, count: x.n })),
    byCity: count(placeCounts.filter((p) => p.kind !== "country")).slice(0, 8).map((x) => ({ slug: x.slug, count: x.n })),
    byField: count(catCounts.filter((c) => c.isField && c.slug !== "other")).slice(0, 10).map((x) => ({ slug: x.slug, count: x.n })),
    byRole: count(catCounts.filter((c) => c.isRole)).slice(0, 8).map((x) => ({ slug: x.slug, count: x.n })),
    companies: [...byCompany.entries()]
      .filter(([, n]) => n >= 3)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, n]) => ({ name, count: n })),
    remote: rows.filter((r) => r.workType === "remote").length,
    hybrid: rows.filter((r) => r.workType === "hybrid").length,
  };
}
