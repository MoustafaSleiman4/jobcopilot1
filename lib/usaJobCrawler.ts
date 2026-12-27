// Crawls United States jobs for AmericaJobCopilot into public.retrieved_jobs
// (site = 'usa'). Runs once a day from app/api/cron/crawl-usa.
//
// Two kinds of source, all official APIs rather than scraped pages:
//  - Company career boards on Greenhouse, Lever and Ashby. Free, no key, and
//    complete: each call returns every job the company has open right now.
//  - Jooble, for fields employers post elsewhere (nursing, driving, trades,
//    retail). Metered, so only a few searches a day, rotating through
//    states and job types.
//
// Listings live 7 days and are renewed every day they are still published, so
// a job that closes drops off within a week and one failed run removes nothing.

import type { SupabaseClient } from "@supabase/supabase-js";
import { detectAtsPlatform } from "@/lib/atsPlatform";
import { inferIndustry, inferWorkType } from "@/lib/jobSources";
import { employmentTypeOf, salaryOf, type Salary } from "@/lib/seo/jobPage";
import { US_STATE_NAMES, normalizeUsLocation } from "@/lib/usLocations";

type Board = [slug: string, company: string];

// A board that no longer exists simply returns nothing; the run's response
// lists empty ones so they can be pruned.
const GREENHOUSE: Board[] = [
  ["stripe", "Stripe"], ["airbnb", "Airbnb"], ["databricks", "Databricks"], ["coinbase", "Coinbase"],
  ["figma", "Figma"], ["discord", "Discord"], ["reddit", "Reddit"], ["pinterest", "Pinterest"],
  ["lyft", "Lyft"], ["instacart", "Instacart"], ["robinhood", "Robinhood"], ["affirm", "Affirm"],
  ["brex", "Brex"], ["gusto", "Gusto"], ["asana", "Asana"], ["dropbox", "Dropbox"], ["twilio", "Twilio"],
  ["datadog", "Datadog"], ["mongodb", "MongoDB"], ["elastic", "Elastic"], ["okta", "Okta"],
  ["roblox", "Roblox"], ["duolingo", "Duolingo"], ["sofi", "SoFi"], ["chime", "Chime"], ["samsara", "Samsara"],
  ["toast", "Toast"], ["verkada", "Verkada"], ["scaleai", "Scale AI"], ["anthropic", "Anthropic"],
  ["waymo", "Waymo"], ["spacex", "SpaceX"], ["andurilindustries", "Anduril"], ["flexport", "Flexport"],
  ["faire", "Faire"], ["gitlab", "GitLab"], ["squarespace", "Squarespace"], ["peloton", "Peloton"],
  ["sweetgreen", "Sweetgreen"], ["doordashusa", "DoorDash"], ["klaviyo", "Klaviyo"],
  ["justworks", "Justworks"], ["carta", "Carta"], ["thetradedesk", "The Trade Desk"],
  ["epicgames", "Epic Games"], ["riotgames", "Riot Games"], ["nuro", "Nuro"], ["lucidmotors", "Lucid Motors"],
  ["relativity", "Relativity Space"], ["onemedical", "One Medical"], ["oscar", "Oscar Health"],
  ["zocdoc", "Zocdoc"], ["flatironhealth", "Flatiron Health"], ["ginkgobioworks", "Ginkgo Bioworks"],
  ["formlabs", "Formlabs"], ["stitchfix", "Stitch Fix"], ["glossier", "Glossier"], ["harrys", "Harry's"],
  ["buzzfeed", "BuzzFeed"], ["voxmedia", "Vox Media"], ["axios", "Axios"], ["vaynermedia", "VaynerMedia"],
  ["hubspotjobs", "HubSpot"], ["lattice", "Lattice"], ["fanduel", "FanDuel"], ["natera", "Natera"],
  ["omadahealth", "Omada Health"], ["recursionpharmaceuticals", "Recursion"], ["doximity", "Doximity"],
  ["talkspace", "Talkspace"], ["calm", "Calm"], ["khanacademy", "Khan Academy"], ["janestreet", "Jane Street"],
  ["point72", "Point72"], ["drweng", "DRW"], ["imc", "IMC Trading"], ["akunacapital", "Akuna Capital"],
  ["jumptrading", "Jump Trading"], ["towerresearchcapital", "Tower Research Capital"],
  ["virtu", "Virtu Financial"], ["wehrtyou", "Hudson River Trading"], ["schonfeld", "Schonfeld"],
  ["squarepointcapital", "Squarepoint Capital"], ["aquaticcapitalmanagement", "Aquatic Capital"],
  ["addepar1", "Addepar"], ["mercury", "Mercury"], ["upstart", "Upstart"], ["project44", "project44"],
  ["everlane", "Everlane"], ["bombas", "Bombas"], ["codeforamerica", "Code for America"], ["aclu", "ACLU"],
  ["mozilla", "Mozilla"], ["fervoenergy", "Fervo Energy"], ["redwoodmaterials", "Redwood Materials"],
  ["flyzipline", "Zipline"], ["astranis", "Astranis"], ["rocketlab", "Rocket Lab"], ["vast", "Vast"],
  ["planetlabs", "Planet Labs"], ["apptronik", "Apptronik"], ["figureai", "Figure"],
  ["agilityrobotics", "Agility Robotics"], ["neuralink", "Neuralink"], ["pagerduty", "PagerDuty"],
  ["sumologic", "Sumo Logic"], ["fastly", "Fastly"], ["newrelic", "New Relic"], ["rubrik", "Rubrik"],
  ["purestorage", "Pure Storage"], ["zscaler", "Zscaler"], ["tanium", "Tanium"],
  ["crunchyroll", "Crunchyroll"], ["intercom", "Intercom"], ["calendly", "Calendly"],
  ["smartsheet", "Smartsheet"], ["qualtrics", "Qualtrics"], ["celonis", "Celonis"], ["coreweave", "CoreWeave"],
  ["togetherai", "Together AI"], ["nextdoor", "Nextdoor"], ["taskrabbit", "Taskrabbit"],
  ["hellofresh", "HelloFresh"], ["everquote", "EverQuote"], ["cargurus", "CarGurus"], ["carvana", "Carvana"],
  ["bird", "Bird"], ["evolvevacationrental", "Evolve"], ["tripactions", "Navan"], ["seatgeek", "SeatGeek"],
  ["stubhubinc", "StubHub"], ["scopely", "Scopely"], ["bungie", "Bungie"], ["sezzle", "Sezzle"],
  ["ziprecruiter", "ZipRecruiter"], ["misfitsmarket", "Misfits Market"], ["thrivemarket", "Thrive Market"],
  ["givewell", "GiveWell"],
];
const LEVER: Board[] = [
  ["palantir", "Palantir"], ["veeva", "Veeva Systems"], ["matchgroup", "Match Group"], ["zoox", "Zoox"],
  ["ro", "Ro"], ["gopuff", "Gopuff"], ["wealthfront", "Wealthfront"], ["outreach", "Outreach"],
  ["houzz", "Houzz"], ["metabase", "Metabase"], ["15five", "15Five"], ["pointclickcare", "PointClickCare"],
  ["belvederetrading", "Belvedere Trading"], ["activecampaign", "ActiveCampaign"],
  ["anchorage", "Anchorage Digital"], ["rover", "Rover"], ["jumpcloud", "JumpCloud"], ["kitware", "Kitware"],
  ["aledade", "Aledade"], ["lyrahealth", "Lyra Health"], ["everlywell", "Everlywell"],
  ["logrocket", "LogRocket"], ["finix", "Finix Payments"], ["sysdig", "Sysdig"], ["penumbrainc", "Penumbra"],
];
const ASHBY: Board[] = [
  ["openai", "OpenAI"], ["notion", "Notion"], ["ramp", "Ramp"], ["linear", "Linear"],
  ["perplexity", "Perplexity"], ["replit", "Replit"], ["supabase", "Supabase"], ["posthog", "PostHog"],
  ["quora", "Quora"], ["vanta", "Vanta"], ["drata", "Drata"], ["modal", "Modal"], ["harvey", "Harvey"],
  ["sierra", "Sierra"], ["decagon", "Decagon"], ["elevenlabs", "ElevenLabs"], ["benchling", "Benchling"],
  ["patreon", "Patreon"], ["lemonade", "Lemonade"], ["snowflake", "Snowflake"], ["zip", "Zip"],
  ["plaid", "Plaid"], ["anyscale", "Anyscale"], ["cohere", "Cohere"], ["langchain", "LangChain"],
  ["baseten", "Baseten"], ["mercor", "Mercor"], ["sardine", "Sardine"], ["hims-and-hers", "Hims & Hers"],
  ["ambiencehealthcare", "Ambience Healthcare"], ["abridge", "Abridge"], ["tennr", "Tennr"],
  ["docker", "Docker"], ["1password", "1Password"], ["suno", "Suno"], ["cognition", "Cognition"],
  ["lovable", "Lovable"], ["vapi", "Vapi"], ["commure", "Commure"], ["clickup", "ClickUp"],
  ["gorgias", "Gorgias"], ["watershed", "Watershed"], ["rula", "Rula"], ["kalshi", "Kalshi"],
  ["polymarket", "Polymarket"], ["crusoe", "Crusoe"], ["lambda", "Lambda"], ["writer", "Writer"],
  ["finch", "Finch"], ["pylon", "Pylon"], ["hightouch", "Hightouch"], ["warp", "Warp"],
  ["mintlify", "Mintlify"], ["resend", "Resend"], ["knock", "Knock"],
];

const JOOBLE_KEYWORDS = [
  "registered nurse", "truck driver", "warehouse", "accountant", "electrician", "teacher", "retail manager",
  "customer service", "construction", "medical assistant", "restaurant manager", "sales", "mechanic",
  "administrative assistant", "project manager", "human resources", "security officer", "caregiver",
];
const JOOBLE_STATES = [
  "Texas", "California", "New York", "Florida", "Illinois", "Pennsylvania", "Ohio", "Georgia",
  "North Carolina", "Michigan", "New Jersey", "Virginia", "Washington", "Arizona", "Massachusetts",
  "Tennessee", "Colorado",
];
const JOOBLE_CALLS_PER_RUN = 6;

const MAX_PER_COMPANY = 150; // keeps one giant from filling the site
const LIFETIME_DAYS = 7;
const STALE_AFTER_HOURS = 20;
const JOOBLE_AFTER_HOURS = 20;
const FORCED_AFTER_MINUTES = 30;

type Row = {
  source: string;
  source_job_id: string;
  title: string;
  company: string;
  location: string;
  apply_url: string;
  /** Real posting date. Missing for Jooble when it doesn't give one. */
  posted_at: string | null;
  hint: string;
  /** Full text, only from boards that can't be asked for a single job later. */
  details?: { html: string; employment_type: string | null; salary: Salary | null };
};

async function getJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(20_000), ...init });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

function isoDate(value: unknown): string | null {
  const ms = typeof value === "number" ? value : typeof value === "string" ? Date.parse(value) : NaN;
  // A future or absurd date would pin a job to the top of "newest first".
  return Number.isFinite(ms) && ms > Date.UTC(2015, 0) && ms <= Date.now() ? new Date(ms).toISOString() : null;
}

type GreenhouseJob = {
  id: number;
  title?: string;
  absolute_url?: string;
  location?: { name?: string };
  first_published?: string;
  updated_at?: string;
  company_name?: string;
};

async function greenhouse([slug, company]: Board): Promise<Row[]> {
  const data = await getJson<{ jobs?: GreenhouseJob[] }>(`https://boards-api.greenhouse.io/v1/boards/${slug}/jobs`);
  return (data?.jobs ?? []).flatMap((j) => {
    const raw = j.location?.name ?? "";
    const location = normalizeUsLocation(raw);
    if (!location || !j.title || !j.absolute_url) return [];
    return [{
      source: "greenhouse", source_job_id: `usa-gh-${slug}-${j.id}`, title: j.title,
      company: j.company_name?.replace(/^(employment|career|job) opportunities at /i, "").trim() || company, location,
      apply_url: j.absolute_url, posted_at: isoDate(j.first_published ?? j.updated_at), hint: raw,
    }];
  });
}

type LeverJob = {
  id?: string;
  text?: string;
  hostedUrl?: string;
  createdAt?: number;
  workplaceType?: string;
  categories?: { location?: string; allLocations?: string[] };
};

async function lever([slug, company]: Board): Promise<Row[]> {
  const data = await getJson<LeverJob[]>(`https://api.lever.co/v0/postings/${slug}?mode=json`);
  return (Array.isArray(data) ? data : []).flatMap((j) => {
    const raw = (j.categories?.allLocations?.length ? j.categories.allLocations : [j.categories?.location ?? ""]).join(" | ");
    const location = normalizeUsLocation(raw);
    if (!location || !j.text || !j.hostedUrl || !j.id) return [];
    return [{
      source: "lever", source_job_id: `usa-lv-${slug}-${j.id}`, title: j.text, company, location,
      apply_url: j.hostedUrl, posted_at: isoDate(j.createdAt), hint: `${raw} ${j.workplaceType ?? ""}`,
    }];
  });
}

type AshbyAddress = { postalAddress?: { addressLocality?: string; addressRegion?: string; addressCountry?: string } };
type AshbyJob = {
  id?: string;
  title?: string;
  location?: string;
  secondaryLocations?: { location?: string }[];
  address?: AshbyAddress | null;
  isListed?: boolean;
  isRemote?: boolean;
  workplaceType?: string;
  jobUrl?: string;
  publishedAt?: string;
  descriptionHtml?: string;
  employmentType?: string;
  compensation?: { summaryComponents?: { compensationType?: string; interval?: string; currencyCode?: string | null; minValue?: number | null; maxValue?: number | null }[] };
};

async function ashby([slug, company]: Board): Promise<Row[]> {
  const data = await getJson<{ jobs?: AshbyJob[] }>(`https://api.ashbyhq.com/posting-api/job-board/${slug}?includeCompensation=true`);
  return (data?.jobs ?? []).flatMap((j) => {
    const a = j.address?.postalAddress;
    const structured = [a?.addressLocality, a?.addressRegion, a?.addressCountry].filter(Boolean).join(", ");
    const raw = [j.location ?? "", ...(j.secondaryLocations ?? []).map((l) => l.location ?? "")].join(" | ");
    const location = normalizeUsLocation(raw) ?? normalizeUsLocation(structured);
    if (j.isListed === false || !location || !j.title || !j.jobUrl || !j.id) return [];
    const pay = j.compensation?.summaryComponents?.find((c) => c.compensationType === "Salary");
    return [{
      source: "ashby", source_job_id: `usa-as-${slug}-${j.id}`, title: j.title, company, location,
      apply_url: j.jobUrl, posted_at: isoDate(j.publishedAt),
      hint: `${raw} ${j.isRemote ? "remote" : ""} ${j.workplaceType ?? ""}`,
      details: j.descriptionHtml
        ? {
            html: j.descriptionHtml,
            employment_type: employmentTypeOf(j.employmentType?.replace(/([a-z])([A-Z])/g, "$1 $2")),
            salary: salaryOf(pay?.minValue, pay?.maxValue, pay?.currencyCode, pay?.interval ?? ""),
          }
        : undefined,
    }];
  });
}

type JoobleJob = { id?: string | number; title?: string; company?: string; location?: string; link?: string; snippet?: string; updated?: string };

/** Today's searches: a different slice of keyword x state every day. */
export function joobleSearches(day: number): { keywords: string; location: string }[] {
  return Array.from({ length: JOOBLE_CALLS_PER_RUN }, (_, i) => {
    const n = day * JOOBLE_CALLS_PER_RUN + i;
    return { keywords: JOOBLE_KEYWORDS[n % JOOBLE_KEYWORDS.length], location: JOOBLE_STATES[n % JOOBLE_STATES.length] };
  });
}

async function jooble(apiKey: string, search: { keywords: string; location: string }): Promise<Row[]> {
  const data = await getJson<{ jobs?: JoobleJob[] }>(`https://jooble.org/api/${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...search, ResultOnPage: 100, page: 1 }),
  });
  return (data?.jobs ?? []).flatMap((j) => {
    // The search itself was scoped to a state, so an unreadable place name still belongs there.
    const location = normalizeUsLocation(j.location ?? "") ?? search.location;
    if (!j.title || !j.link || !j.company) return [];
    return [{
      source: "jooble", source_job_id: `usa-jo-${j.id ?? j.link}`, title: j.title, company: j.company, location,
      apply_url: j.link, posted_at: isoDate(j.updated), hint: `${j.location ?? ""} ${j.snippet ?? ""}`,
    }];
  });
}

async function pooled<T, R>(items: T[], limit: number, run: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await run(items[i]);
      }
    })
  );
  return out;
}

/** Newest first, one row per URL and per title + company + place, capped per company. */
export function selectRows(rows: Row[]): Row[] {
  const urls = new Set<string>();
  const keys = new Set<string>();
  const perCompany = new Map<string, number>();
  return [...rows]
    .sort((a, b) => (b.posted_at ?? "").localeCompare(a.posted_at ?? ""))
    .filter((r) => {
      const key = `${r.title}|${r.company}|${r.location}`.toLowerCase().replace(/\s+/g, " ");
      const n = perCompany.get(r.company) ?? 0;
      if (urls.has(r.apply_url) || keys.has(key) || n >= MAX_PER_COMPANY) return false;
      urls.add(r.apply_url);
      keys.add(key);
      perCompany.set(r.company, n + 1);
      return true;
    });
}

// American job titles the shared list (written for Gulf listings) doesn't know.
// Only asked when that list says "Other"; the first match wins.
const US_TITLES: [industry: string, title: RegExp][] = [
  ["Healthcare", /\b(therap(y|ist)|phlebotom|medical|patient|caregiver|dental|clinic|mental health|psycholog|psychiatr|nutrition|dietit|lpn|cna|rn)/i],
  ["Legal", /\b(counsel|legal|law clerk|litigation)\b/i],
  ["Human Resources", /\b(recruit|people (partner|operations|ops)|talent|sourcer|compensation|benefits|workplace)/i],
  ["Customer Support", /\b(customer|client) (success|experience|support|care|solutions)|\bsupport\b|\bmember (services|experience)/i],
  ["Finance & Banking", /\b(accounting|accounts (payable|receivable)|tax|treasury|controller|payroll|trader|trading|quantitative|risk|underwrit|actuar|revenue|fp&a|billing|compliance)\b/i],
  ["Marketing", /\b(communications|public relations|media|copywriter|editor|social|campaign|community|creative|events?)\b/i],
  ["Sales & Business Development", /\b(account (manager|director|management|lead)|partner(ships)?|enterprise|solutions consultant|go-to-market|gtm|commercial|customer engagement|enablement)\b/i],
  ["Manufacturing & Industrial", /\b(technician|mechanic|machin(e|ist)|assembl|weld|electrician|production|maintenance|electrical|mechanical|automotive|tooling|quality|fabricat|avionics|propulsion|cnc|test operator)/i],
  ["Operations & Supply Chain", /\b(driver|truck|courier|delivery|fulfillment|inventory|sourcing|buyer|planner|shift|facilities|fleet|dispatch|program manager|project manager|technical program|chief of staff|administrative|executive assistant|coordinator|security officer|strategy)\b/i],
  ["Education", /\b(learning|instructor|education|training|teaching)\b/i],
  ["Design", /\b(design|artist|animator|illustrator)\b/i],
  ["Technology/Software/IT", /\b(engineering|technical|product|research(er)?|scientist|analytics|platform|infrastructure|security|systems|architecture|machine learning|ai|technology|analyst)\b/i],
];

function industryOf(r: Row): string {
  const known = inferIndustry(r.title, r.company);
  return known === "Other" ? (US_TITLES.find(([, title]) => title.test(r.title))?.[0] ?? "Other") : known;
}

export type CrawlResult =
  | { crawled: false; reason: string }
  | { crawled: true; found: number; stored: number; closed: number; bySource: Record<string, number>; emptyBoards: string[]; errors: string[] };

/**
 * Takes down jobs their employer has closed, instead of leaving them up for the
 * rest of their week. Only for boards that answered: a board that failed or came
 * back empty says nothing about its jobs.
 */
async function removeClosed(admin: SupabaseClient, found: Row[], renewedUntil: string): Promise<number> {
  const open = new Set(found.map((r) => r.source_job_id));
  const boardOf = (id: string) => id.replace(/-(\d+|[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12})$/, "");
  const boards = new Set(found.filter((r) => r.source !== "jooble").map((r) => boardOf(r.source_job_id)));
  const closed: string[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await admin
      .from("retrieved_jobs")
      .select("id,source_job_id")
      .eq("site", "usa")
      .neq("source", "jooble")
      .lt("expires_at", renewedUntil)
      .order("id")
      .range(from, from + 999);
    if (error || !data) return 0;
    for (const r of data) if (boards.has(boardOf(r.source_job_id)) && !open.has(r.source_job_id)) closed.push(r.id);
    if (data.length < 1000) break;
  }
  for (let i = 0; i < closed.length; i += 100) await admin.from("retrieved_jobs").delete().in("id", closed.slice(i, i + 100));
  return closed.length;
}

/**
 * force: a person asked for it (the seed link), so the last crawl only has to be
 * half an hour old.
 * daily: the morning cron. It runs however recent the last crawl is, and always
 * searches Jooble, so visits in between can't keep postponing either.
 * Otherwise the metered Jooble searches wait until the last crawl is 20 hours old.
 */
export async function crawlUsaJobs(admin: SupabaseClient, { force = false, daily = false } = {}): Promise<CrawlResult> {
  // Claim the run first (same lock as the Gulf refresh), so two visitors or a
  // visitor and the cron can't both crawl.
  const now = new Date();
  const staleTime = new Date(now.getTime() - STALE_AFTER_HOURS * 3_600_000).toISOString();
  const soon = force || daily;
  const staleBefore = soon ? new Date(now.getTime() - FORCED_AFTER_MINUTES * 60_000).toISOString() : staleTime;
  const { data: meta } = await admin.from("job_cache_meta").select("last_refreshed_at").eq("site", "usa").maybeSingle();
  const joobleDue = daily || !meta?.last_refreshed_at || new Date(meta.last_refreshed_at).getTime() < now.getTime() - JOOBLE_AFTER_HOURS * 3_600_000;
  const { data: claimed, error: claimError } = await admin
    .from("job_cache_meta")
    .update({ last_refreshed_at: now.toISOString() })
    .eq("site", "usa")
    .or(`last_refreshed_at.is.null,last_refreshed_at.lt.${staleBefore}`)
    .select("site");
  if (claimError) return { crawled: false, reason: claimError.message };
  if (!claimed?.length) return { crawled: false, reason: soon ? `already updated in the last ${FORCED_AFTER_MINUTES} minutes` : "already updated in the last hours" };

  const emptyBoards: string[] = [];
  const crawlBoards = async (name: string, boards: Board[], fetcher: (b: Board) => Promise<Row[]>) => {
    const results = await pooled(boards, 10, fetcher);
    results.forEach((r, i) => r.length === 0 && emptyBoards.push(`${name}:${boards[i][0]}`));
    return results.flat();
  };
  const key = process.env.JOOBLE_API_KEY;
  const day = Math.floor(now.getTime() / 86_400_000);
  const [gh, lv, as, jo] = await Promise.all([
    crawlBoards("greenhouse", GREENHOUSE, greenhouse),
    crawlBoards("lever", LEVER, lever),
    crawlBoards("ashby", ASHBY, ashby),
    key && joobleDue ? pooled(joobleSearches(day), 3, (s) => jooble(key, s)).then((r) => r.flat()) : [],
  ]);

  const found = [...gh, ...lv, ...as, ...jo];
  const rows = selectRows(found);
  if (rows.length === 0) {
    // Nothing came back at all: a network problem, not an empty country. Release
    // the claim so the next trigger retries.
    await admin.from("job_cache_meta").update({ last_refreshed_at: null }).eq("site", "usa");
    return { crawled: false, reason: "no source returned any jobs" };
  }

  const expires_at = new Date(now.getTime() + LIFETIME_DAYS * 86_400_000).toISOString();
  const toDb = (r: Row) => ({
    site: "usa",
    source: r.source,
    source_job_id: r.source_job_id,
    title: r.title.trim(),
    company: r.company.trim(),
    location: r.location,
    apply_url: r.apply_url,
    apply_type: "external",
    industry: industryOf(r),
    work_type: inferWorkType(r.location, `${r.title} ${r.hint}`),
    ats_platform: detectAtsPlatform(r.apply_url),
    expires_at,
  });

  // created_at is what the site shows and sorts by, so it carries the real
  // posting date. Undated rows go separately: leaving the column out keeps the
  // date an existing row already has.
  const dated = rows.filter((r) => r.posted_at).map((r) => ({ ...toDb(r), created_at: r.posted_at }));
  const undated = rows.filter((r) => !r.posted_at).map(toDb);
  const errors: string[] = [];
  let stored = 0;
  for (const batch of [dated, undated]) {
    for (let i = 0; i < batch.length; i += 500) {
      const chunk = batch.slice(i, i + 500);
      const { error } = await admin.from("retrieved_jobs").upsert(chunk, { onConflict: "apply_url" });
      if (error) errors.push(error.message);
      else stored += chunk.length;
    }
  }
  await admin.from("retrieved_jobs").delete().eq("site", "usa").lt("expires_at", now.toISOString());
  const closed = await removeClosed(admin, found, expires_at);

  // Only what isn't there yet: the texts hardly ever change after publishing.
  const have = new Set<string>();
  for (let from = 0; ; from += 1000) {
    const { data } = await admin.from("job_details").select("apply_url").order("apply_url").range(from, from + 999);
    data?.forEach((d) => have.add(d.apply_url));
    if (!data || data.length < 1000) break;
  }
  const texts = rows.flatMap((r) => (r.details && !have.has(r.apply_url) ? [{ apply_url: r.apply_url, ...r.details }] : []));
  for (let i = 0; i < texts.length; i += 200) {
    const { error } = await admin
      .from("job_details").upsert(texts.slice(i, i + 200), { onConflict: "apply_url", ignoreDuplicates: true });
    if (error) errors.push(`job_details: ${error.message}`);
  }

  return {
    crawled: true,
    found: found.length,
    stored,
    closed,
    bySource: { greenhouse: gh.length, lever: lv.length, ashby: as.length, jooble: jo.length },
    emptyBoards,
    errors,
  };
}

export const USA_LOCATIONS = US_STATE_NAMES;
