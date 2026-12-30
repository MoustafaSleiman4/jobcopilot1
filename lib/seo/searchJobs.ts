import type { SiteId } from "@/lib/site/config";
import { isInUsState, normalizeUsLocation, US_STATE_NAMES, US_STATES } from "@/lib/usLocations";
import { getSearchableJobs, type LiveJob } from "./liveJobs";

// The public job search of AmericaJobCopilot. It runs over the index the list
// pages already keep in memory, so a search costs no database query.

export const SEARCH_PAGE_SIZE = 20;
const MAX_QUERY = 80;

export type JobSearch = { q: string; location: string; remote: boolean; page: number };
export type SearchResult = { total: number; jobs: LiveJob[]; pages: number };

type Raw = string | string[] | undefined;
const text = (v: Raw) => (Array.isArray(v) ? v[0] : v ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_QUERY);

export function parseSearch(params: Record<string, Raw>): JobSearch {
  const page = Number.parseInt(text(params.page), 10);
  let location = text(params.l);
  let remote = text(params.remote) === "1";
  // People type "remote" as the place.
  if (/^remote\b/i.test(location)) {
    remote = true;
    location = location.replace(/^remote\b[\s,|-]*(in\s+)?/i, "");
  }
  if (/^(usa|us|u\.s\.a?\.?|united states|america|anywhere)$/i.test(location)) location = "";
  return { q: text(params.q), location, remote, page: Number.isFinite(page) ? Math.min(Math.max(page, 1), 500) : 1 };
}

/** The address of a search, without the parts that are empty. */
export function searchPath(s: Partial<JobSearch>): string {
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  if (s.location) p.set("l", s.location);
  if (s.remote) p.set("remote", "1");
  if (s.page && s.page > 1) p.set("page", String(s.page));
  const query = p.toString();
  return `/jobs/search${query ? `?${query}` : ""}`;
}

const FILLER = new Set(["job", "jobs", "in", "the", "a", "an", "for", "and", "of", "at", "near", "me", "hiring", "vacancy", "vacancies", "position", "positions"]);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every word has to start a word of the text: "nurse" finds "Nurses", "it" doesn't find "with". */
function wordTests(q: string): RegExp[] {
  return q
    .toLowerCase()
    .split(/[\s,/|]+/)
    .filter((w) => w && !FILLER.has(w))
    .slice(0, 8)
    .map((w) => {
      const stem = w.length > 4 ? w.replace(/s$/, "") : w;
      return new RegExp(`(?:^|[^a-z0-9])${escape(stem)}${w.length <= 3 ? "(?![a-z0-9])" : ""}`, "i");
    });
}

function placeTest(location: string): (jobLocation: string) => boolean {
  if (!location) return () => true;
  // "New York" and "Washington" mean the whole state, city included.
  const state = US_STATES[location.toUpperCase()] ?? US_STATE_NAMES.find((n) => n.toLowerCase() === location.toLowerCase());
  if (state) return (l) => isInUsState(l, state);
  const known = normalizeUsLocation(location);
  const wanted = (known && known !== "United States" ? known : location).toLowerCase();
  // From the start of a place, so "York" finds York and not New York.
  const re = new RegExp(`(?:^|\\| )${escape(wanted)}`, "i");
  return (l) => re.test(l);
}

export async function searchJobs(site: SiteId, search: JobSearch): Promise<SearchResult> {
  const words = wordTests(search.q);
  const inPlace = placeTest(search.location);
  const inTitle: LiveJob[] = [];
  const elsewhere: LiveJob[] = [];
  for (const job of await getSearchableJobs(site)) {
    if (search.remote && job.workType !== "remote") continue;
    if (!inPlace(job.location ?? "")) continue;
    if (words.every((w) => w.test(job.title))) inTitle.push(job);
    else {
      const all = `${job.title} ${job.company ?? ""}`;
      if (words.every((w) => w.test(all))) elsewhere.push(job);
    }
  }
  // Newest first within each; those that can be read and applied to here come before the rest.
  const found = [inTitle, elsewhere].flatMap((g) => [...g.filter((j) => j.page), ...g.filter((j) => !j.page)]);
  const from = (search.page - 1) * SEARCH_PAGE_SIZE;
  return { total: found.length, jobs: found.slice(from, from + SEARCH_PAGE_SIZE), pages: Math.ceil(found.length / SEARCH_PAGE_SIZE) };
}
