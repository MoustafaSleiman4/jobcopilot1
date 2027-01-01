import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SiteId } from "@/lib/site/config";
import { SITES } from "@/lib/site/config";
import { seoFor } from "./forSite";
import type { Place } from "./places";
import { employerName, employerSlug, hasJobPage } from "./jobPath";
import { ALL_CATEGORIES, MIN_COMBO_JOBS, categoriesOf, jobMatches, type Category } from "./categories";

// Live, real numbers for the public "Jobs in <place>" pages — so each page has
// genuinely fresh, place-specific content that changes as the jobs feed does,
// instead of static copy that never moves. Same data source and "still-fresh"
// filter as lib/homeStats.ts (retrieved_jobs has RLS on with no policies, so
// this uses the server-only admin client; read-only SELECTs, nothing written).
//
// Only title / company / location / work type / industry are exposed. The
// apply URL is never sent to these pages: on the Gulf site applying is a Pro
// feature, and on the USA one it is on the job's own page (jobPage.ts).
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
  createdAt: string;
  /** Has a page of its own, at jobPath(). */
  page?: true;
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
  /** When the newest matching job was added (ISO), for lastmod/dateModified. */
  latestAt: string | null;
};

const LATEST_LIMIT = 20;
const SCAN_LIMIT = 1000; // rows scanned to build the industry breakdown

/** Jobs with a page of their own before the rest, so the lists link to them. Keeps the order otherwise. */
function pagesFirst<T extends { page?: boolean }>(jobs: T[]): T[] {
  return [...jobs.filter((j) => j.page), ...jobs.filter((j) => !j.page)];
}

function feedConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
}

// Throws on a query error. unstable_cache stores whatever is returned, so
// returning null here would keep a one-second database blip on the page for
// the next hour; a throw is never cached.
async function fetchPlaceJobs(site: SiteId, terms: string[]): Promise<PlaceJobs> {
  const admin = createAdminClient();
  const filter = terms.map((t) => `location.ilike."${t.replace(/%/g, "*")}"`).join(",");
  const { data, count, error } = await admin
    .from("retrieved_jobs")
    .select("id,title,company,location,work_type,industry,created_at,source", { count: "exact" })
    .eq("site", site)
    .gt("expires_at", new Date().toISOString())
    .or(filter)
    .order("created_at", { ascending: false })
    .limit(SCAN_LIMIT);

  if (error || !data) throw new Error(`jobs feed query failed: ${error?.message ?? "no data"}`);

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
    latestAt: (data[0]?.created_at as string | undefined) ?? null,
    jobs: pagesFirst(data.map((row) => ({ ...row, page: hasJobPage(site, row.source) }))).slice(0, LATEST_LIMIT).map((row) => ({
      id: row.id as string,
      title: cleanTitle(row.title as string),
      company: (row.company as string | null) ?? null,
      location: (row.location as string | null) ?? null,
      workType: (row.work_type as string | null) ?? null,
      industry: (row.industry as string | null) ?? null,
      createdAt: row.created_at as string,
      ...(hasJobPage(site, row.source) && { page: true as const }),
    })),
    industries: [...byIndustry.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, n]) => ({ name, count: n })),
  };
}

export async function getPlaceJobs(site: SiteId, slug: string, terms: string[]): Promise<PlaceJobs | null> {
  const cached = unstable_cache(() => fetchPlaceJobs(site, terms), ["seo-place-jobs-v5", site, slug], {
    revalidate: 3600,
  });
  // No database configured (local dev, CI) or a failed query: the page falls
  // back to its hand-written copy and omits the live block.
  if (!feedConfigured()) return null;
  try {
    return await cached();
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// "<field> jobs in <place>" support. One cached pass over the fresh jobs feed
// (title/company/location/industry only), matched to places in memory, so the
// sitemap and every combined page share a single query per hour instead of one
// per place x field.
// ---------------------------------------------------------------------------

// Next caches at most 2 MB per entry, so the index is kept in chunks.
const INDEX_CHUNK_ROWS = 4000;
// Jobs change about once a day, and the crawls clear jobsTag when they finish.
const INDEX_REVALIDATE_SECONDS = 6 * 3600;
/** One tag per site, cleared by refreshJobPages(). */
export const jobsTag = (site: SiteId) => `jobs-index-${site}`;
// A warm server keeps the parsed index, some 13,000 rows, between requests.
const INDEX_MEMORY_MS = 15 * 60_000;
const MAX_INDEX_CHUNKS = 8;

/** Some scraped titles carry encoding debris ("Â ", stray control chars). */
export function cleanTitle(raw: string): string {
  return raw.replace(/[\u00c2\u00c3][\u00a0\s]?/g, "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim();
}

// Throws on error for the same reason as fetchPlaceJobs, and so that a failure
// part-way through paging can't be cached as if it were the whole feed.
async function fetchIndexChunk(site: SiteId, chunk: number): Promise<LiveJob[]> {
  const admin = createAdminClient();
  const now = new Date().toISOString();
  const start = chunk * INDEX_CHUNK_ROWS;
  const readPage = async (from: number): Promise<LiveJob[]> => {
    const { data, error } = await admin
      .from("retrieved_jobs")
      .select("id,title,company,location,work_type,industry,created_at,source")
      .eq("site", site)
      .gt("expires_at", now)
      .order("created_at", { ascending: false })
      // Bulk imports share one created_at; without a tiebreaker, rows can
      // repeat or go missing between pages.
      .order("id")
      .range(from, from + 999);
    if (error?.code === "PGRST103") return []; // past the last row
    if (error || !data) throw new Error(`jobs feed query failed: ${error?.message ?? "no data"}`);
    return data.map((r) => ({
      id: r.id as string,
      title: cleanTitle(r.title as string),
      company: (r.company as string | null) ?? null,
      location: (r.location as string | null) ?? null,
      workType: (r.work_type as string | null) ?? null,
      industry: (r.industry as string | null) ?? null,
      createdAt: r.created_at as string,
      ...(hasJobPage(site, r.source) && { page: true as const }),
    }));
  };
  // The database is far from the server, so the pages are read side by side.
  const offsets = Array.from({ length: INDEX_CHUNK_ROWS / 1000 }, (_, i) => start + i * 1000);
  return (await Promise.all(offsets.map(readPage))).flat();
}

const cachedIndexChunk = (site: SiteId, chunk: number) =>
  unstable_cache(() => fetchIndexChunk(site, chunk), ["seo-fresh-index-v7", site, String(chunk)], {
    revalidate: INDEX_REVALIDATE_SECONDS,
    tags: [jobsTag(site)],
  })();

async function cachedFreshIndex(site: SiteId): Promise<LiveJob[]> {
  const rows: LiveJob[] = [];
  const seen = new Set<string>();
  const chunks: LiveJob[][] = [];
  // Four at a time, going on only while the feed does.
  while (chunks.length < MAX_INDEX_CHUNKS && (chunks.at(-1)?.length ?? INDEX_CHUNK_ROWS) === INDEX_CHUNK_ROWS) {
    const first = chunks.length;
    chunks.push(...(await Promise.all([0, 1, 2, 3].map((i) => cachedIndexChunk(site, first + i)))));
  }
  for (const part of chunks) {
    // Chunks can be cached minutes apart, so a job may have moved between two.
    for (const r of part) {
      if (seen.has(r.id)) continue;
      seen.add(r.id);
      rows.push(r);
    }
  }
  return rows;
}

/** null = no database configured here. Throws if the feed can't be read. */
async function readFreshIndex(site: SiteId): Promise<LiveJob[] | null> {
  if (!feedConfigured()) return null;
  const kept = indexInMemory.get(site);
  if (kept && Date.now() - kept.at < INDEX_MEMORY_MS) return kept.rows;
  const rows = await cachedFreshIndex(site);
  indexInMemory.set(site, { at: Date.now(), rows });
  return rows;
}

const indexInMemory = new Map<SiteId, { at: number; rows: LiveJob[] }>();

/** Same, but a failed read is just "no data", for optional blocks and links. */
async function getFreshIndex(site: SiteId): Promise<LiveJob[] | null> {
  try {
    return await readFreshIndex(site);
  } catch {
    return null;
  }
}

/** Every fresh job, newest first, for the public search. Throws if the feed can't be read. */
export async function getSearchableJobs(site: SiteId): Promise<LiveJob[]> {
  return (await readFreshIndex(site)) ?? [];
}

/**
 * Fails when the jobs feed is configured but unreadable. The sitemap and the
 * category pages call this first, so an outage is a temporary 500 (crawlers
 * retry) instead of a 404 or a sitemap missing most of its pages.
 */
export async function assertFeedReadable(site: SiteId): Promise<void> {
  if (feedConfigured()) await cachedSummary(site);
}

/** Compile the same ILIKE patterns used in SQL (only % wildcards) to a regex. */
function termsToRegex(terms: string[]): RegExp {
  const parts = terms.map(
    (t) => "^" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*") + "$"
  );
  return new RegExp(parts.join("|"), "i");
}

export type JobInsights = {
  /** Jobs the numbers below are counted from: those with a page of their own. */
  counted: number;
  employers: { slug: string; name: string; count: number }[];
  states: { slug: string; count: number }[];
  remote: number;
};
export type ComboJobs = { total: number; jobs: LiveJob[]; latestAt: string | null; insights: JobInsights | null };

const MIN_INSIGHT_JOBS = 20;

/** Who hires and where, for the USA job pages. `places` is off on a page about one place. */
async function insightsOf(site: SiteId, all: LiveJob[], withPlaces: boolean): Promise<JobInsights | null> {
  const jobs = all.filter((j) => j.page);
  if (site !== "usa" || jobs.length < MIN_INSIGHT_JOBS) return null;
  const pages = new Map((await getEmployers(site)).map((e) => [e.slug, e.name]));
  const counts = new Map<string, number>();
  for (const j of jobs) {
    const slug = j.company ? employerSlug(j.company) : "";
    if (pages.has(slug)) counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }
  return {
    counted: jobs.length,
    employers: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([slug, count]) => ({ slug, name: pages.get(slug)!, count })),
    states: withPlaces
      ? seoFor(SITES[site]).countries
          .map((p) => ({ slug: p.slug, count: matchPlace(jobs, p).length }))
          .filter((s) => s.count > 0)
          .sort((a, b) => b.count - a.count)
          .slice(0, 6)
      : [],
    remote: jobs.filter((j) => j.workType === "remote").length,
  };
}

function matchPlace(rows: LiveJob[], place: Place): LiveJob[] {
  const re = termsToRegex(place.terms);
  return rows.filter((r) => r.location && re.test(r.location));
}

export async function getComboJobs(site: SiteId, placeSlug: string, categorySlug: string): Promise<ComboJobs | null> {
  const place = seoFor(SITES[site]).getPlace(placeSlug);
  const category = ALL_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!place || !category) return null;
  const rows = await getFreshIndex(site);
  if (!rows) return null;
  const jobs = matchPlace(rows, place).filter((r) => jobMatches(category, r));
  return {
    total: jobs.length, jobs: pagesFirst(jobs).slice(0, LATEST_LIMIT), latestAt: jobs[0]?.createdAt ?? null,
    insights: await insightsOf(site, jobs, false),
  };
}

/**
 * What the links, the sitemap and the homepage need from the index, as one small
 * cache entry, so those pages don't have to load and scan every job.
 */
type IndexSummary = {
  combos: { place: string; category: string; total: number; latestAt: string }[];
  regions: { category: string; total: number; latestAt: string }[];
  latest: { overall: string | null; places: Record<string, string> };
  market: MarketSnapshot | null;
  employers: Employer[];
  /** Newest jobs with a page of their own, one per employer, for the homepage. */
  newest: LiveJob[];
};

/** An employer whose jobs have pages of their own, so its page has something to list. */
export type Employer = { slug: string; name: string; total: number; latestAt: string };

const HOME_JOBS = 10;

function summarize(site: SiteId, rows: LiveJob[]): IndexSummary {
  const summary: IndexSummary = {
    combos: [],
    regions: [],
    latest: { overall: rows[0]?.createdAt ?? null, places: {} },
    market: marketSnapshot(site, rows),
    employers: [],
    newest: [],
  };
  const employers = new Map<string, Employer>();
  for (const r of rows) {
    if (!r.page || !r.company) continue;
    const slug = employerSlug(r.company);
    const known = employers.get(slug);
    if (known) known.total++;
    else {
      employers.set(slug, { slug, name: employerName(r.company), total: 1, latestAt: r.createdAt });
      if (summary.newest.length < HOME_JOBS) summary.newest.push(r);
    }
  }
  summary.employers = [...employers.values()].filter((e) => e.slug && e.total >= MIN_COMBO_JOBS).sort((a, b) => b.total - a.total);
  for (const place of seoFor(SITES[site]).places) {
    const inPlace = matchPlace(rows, place);
    if (inPlace[0]) summary.latest.places[place.slug] = inPlace[0].createdAt;
    for (const category of categoriesOf(site)) {
      const jobs = inPlace.filter((r) => jobMatches(category, r));
      if (jobs.length >= MIN_COMBO_JOBS) {
        summary.combos.push({ place: place.slug, category: category.slug, total: jobs.length, latestAt: jobs[0].createdAt });
      }
    }
  }
  for (const category of categoriesOf(site)) {
    const jobs = rows.filter((r) => jobMatches(category, r));
    if (jobs.length >= MIN_COMBO_JOBS) {
      summary.regions.push({ category: category.slug, total: jobs.length, latestAt: jobs[0].createdAt });
    }
  }
  return summary;
}

// Throws when the feed can't be read, so a failure is never cached. Reads past
// the in-memory copy, which could be from before the update that cleared this.
const cachedSummary = (site: SiteId): Promise<IndexSummary> =>
  unstable_cache(async () => summarize(site, await cachedFreshIndex(site)), ["seo-index-summary-v6", site], {
    revalidate: INDEX_REVALIDATE_SECONDS,
    tags: [jobsTag(site)],
  })();

async function getSummary(site: SiteId): Promise<IndexSummary | null> {
  if (!feedConfigured()) return null;
  try {
    return await cachedSummary(site);
  } catch {
    return null;
  }
}

const categoryBySlug = new Map(ALL_CATEGORIES.map((c) => [c.slug, c]));

/** All (place, category) pairs with enough live jobs to deserve their own page. */
export async function getIndexableCombos(site: SiteId): Promise<
  { place: Place; category: Category; total: number; latestAt: string }[]
> {
  const { getPlace } = seoFor(SITES[site]);
  return ((await getSummary(site))?.combos ?? []).flatMap((c) => {
    const place = getPlace(c.place);
    const category = categoryBySlug.get(c.category);
    return place && category ? [{ place, category, total: c.total, latestAt: c.latestAt }] : [];
  });
}

/** Employers with a page of their own, biggest first. None on a site without job pages. */
export async function getEmployers(site: SiteId): Promise<Employer[]> {
  return (await getSummary(site))?.employers ?? [];
}

/** The newest jobs, one per employer. None on a site without job pages. */
export async function getNewestJobs(site: SiteId): Promise<LiveJob[]> {
  return (await getSummary(site))?.newest ?? [];
}

/** One employer's open jobs, newest first, with where and in what they are. */
export async function getEmployerJobs(site: SiteId, slug: string) {
  const jobs = ((await getFreshIndex(site)) ?? []).filter((r) => r.page && r.company && employerSlug(r.company) === slug);
  if (!jobs.length) return null;
  const places = seoFor(SITES[site]).places
    .map((place) => ({ place, total: matchPlace(jobs, place).length }))
    .filter((p) => p.total > 0)
    .sort((a, b) => b.total - a.total);
  const fields = categoriesOf(site).map((category) => ({ category, total: jobs.filter((r) => jobMatches(category, r)).length }))
    .filter((f) => f.total > 0)
    .sort((a, b) => b.total - a.total);
  return { name: employerName(jobs[0].company!), jobs, places, fields, latestAt: jobs[0].createdAt };
}

/** Other open jobs like this one: same field first in the same place, then anywhere. */
export async function getSimilarJobs(site: SiteId, job: { id: string; industry: string | null; location: string }, limit: number): Promise<LiveJob[]> {
  const rows = ((await getFreshIndex(site)) ?? []).filter((r) => r.page && r.id !== job.id && r.industry === job.industry);
  const near = rows.filter((r) => r.location === job.location);
  return [...near, ...rows.filter((r) => r.location !== job.location)].slice(0, limit);
}

/** Every job with a page of its own, newest first, posted within the given days. */
export async function getJobsWithPages(site: SiteId, days: number): Promise<LiveJob[]> {
  const since = new Date(Date.now() - days * 86_400_000).toISOString();
  return ((await readFreshIndex(site)) ?? []).filter((r) => r.page && new Date(r.createdAt).toISOString() >= since);
}

// Region-wide ("Engineer jobs in the Gulf & Middle East") pages: every fresh job
// matching the field / role, regardless of place.
export async function getRegionJobs(site: SiteId, categorySlug: string): Promise<ComboJobs | null> {
  const category = ALL_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!category) return null;
  const rows = await getFreshIndex(site);
  if (!rows) return null;
  const jobs = rows.filter((r) => jobMatches(category, r));
  return {
    total: jobs.length, jobs: pagesFirst(jobs).slice(0, LATEST_LIMIT), latestAt: jobs[0]?.createdAt ?? null,
    insights: await insightsOf(site, jobs, true),
  };
}

export async function getIndexableRegionPages(site: SiteId): Promise<{ category: Category; total: number; latestAt: string }[]> {
  return ((await getSummary(site))?.regions ?? []).flatMap((r) => {
    const category = categoryBySlug.get(r.category);
    return category ? [{ category, total: r.total, latestAt: r.latestAt }] : [];
  });
}

/** Newest job per place, plus the newest overall, for sitemap lastmod. */
export async function getLatestByPlace(site: SiteId): Promise<{ overall: string | null; places: Map<string, string> }> {
  const latest = (await getSummary(site))?.latest;
  return { overall: latest?.overall ?? null, places: new Map(Object.entries(latest?.places ?? {})) };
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

export async function getMarketSnapshot(site: SiteId): Promise<MarketSnapshot | null> {
  return (await getSummary(site))?.market ?? null;
}

function marketSnapshot(site: SiteId, rows: LiveJob[]): MarketSnapshot | null {
  if (rows.length < 50) return null;

  const count = (list: { slug: string; n: number }[]) =>
    list.filter((x) => x.n > 0).sort((a, b) => b.n - a.n);

  const placeCounts = seoFor(SITES[site]).places.map((p) => ({ slug: p.slug, kind: p.kind, n: matchPlace(rows, p).length }));
  const catCounts = categoriesOf(site).map((c) => ({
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
    byCountry: count(placeCounts.filter((p) => p.kind === "country")).slice(0, 12).map((x) => ({ slug: x.slug, count: x.n })),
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
