// Crawls United States jobs for AmericaJobCopilot into public.retrieved_jobs
// (site = 'usa'). Runs once a day from app/api/cron/crawl-usa.
//
// Three kinds of source, all official APIs rather than scraped pages:
//  - Company career boards on Greenhouse, Lever and Ashby. Free, no key, and
//    complete: each call returns every job the company has open right now.
//  - The Muse, for the fields those boards are thin on: healthcare, retail,
//    education, hospitality, trades. Free, no key, 500 requests an hour.
//  - Jooble, for fields employers post elsewhere (nursing, driving, trades,
//    retail). Metered, so only a few searches a day, rotating through
//    states and job types.
//
// Listings live 7 days and are renewed every day they are still published, so
// a job that closes drops off within a week and one failed run removes nothing.

import type { SupabaseClient } from "@supabase/supabase-js";
import { detectAtsPlatform } from "@/lib/atsPlatform";
import { inferIndustry, inferWorkType } from "@/lib/jobSources";
import { US_STATE_NAMES, normalizeUsLocation } from "@/lib/usLocations";

type Board = [slug: string, company: string];

// A board that no longer exists simply returns nothing; the run's response
// lists empty ones so they can be pruned.
const GREENHOUSE: Board[] = [
  ["stripe", "Stripe"], ["airbnb", "Airbnb"], ["databricks", "Databricks"], ["cloudflare", "Cloudflare"],
  ["coinbase", "Coinbase"], ["figma", "Figma"], ["discord", "Discord"], ["reddit", "Reddit"],
  ["pinterest", "Pinterest"], ["lyft", "Lyft"], ["instacart", "Instacart"], ["robinhood", "Robinhood"],
  ["affirm", "Affirm"], ["brex", "Brex"], ["gusto", "Gusto"], ["asana", "Asana"], ["dropbox", "Dropbox"],
  ["twilio", "Twilio"], ["datadog", "Datadog"], ["mongodb", "MongoDB"], ["elastic", "Elastic"],
  ["okta", "Okta"], ["roblox", "Roblox"], ["duolingo", "Duolingo"], ["sofi", "SoFi"], ["chime", "Chime"],
  ["samsara", "Samsara"], ["toast", "Toast"], ["verkada", "Verkada"], ["scaleai", "Scale AI"],
  ["anthropic", "Anthropic"], ["waymo", "Waymo"], ["spacex", "SpaceX"], ["andurilindustries", "Anduril"],
  ["flexport", "Flexport"], ["faire", "Faire"], ["gitlab", "GitLab"], ["squarespace", "Squarespace"],
  ["peloton", "Peloton"], ["warbyparker", "Warby Parker"], ["sweetgreen", "Sweetgreen"],
  ["doordashusa", "DoorDash"], ["klaviyo", "Klaviyo"], ["justworks", "Justworks"], ["carta", "Carta"],
  ["marqeta", "Marqeta"], ["betterment", "Betterment"], ["thetradedesk", "The Trade Desk"],
  ["epicgames", "Epic Games"], ["riotgames", "Riot Games"], ["coursera", "Coursera"], ["udemy", "Udemy"],
  ["nuro", "Nuro"], ["lucidmotors", "Lucid Motors"], ["jobyaviation", "Joby Aviation"],
  ["relativity", "Relativity Space"], ["onemedical", "One Medical"], ["oscar", "Oscar Health"],
  ["zocdoc", "Zocdoc"], ["flatironhealth", "Flatiron Health"], ["cityblockhealth", "Cityblock Health"],
  ["headway", "Headway"], ["springhealth66", "Spring Health"], ["guardanthealth", "Guardant Health"],
  ["10xgenomics", "10x Genomics"], ["ginkgobioworks", "Ginkgo Bioworks"], ["formlabs", "Formlabs"],
  ["wayfair", "Wayfair"], ["stitchfix", "Stitch Fix"], ["glossier", "Glossier"], ["harrys", "Harry's"],
  ["buzzfeed", "BuzzFeed"], ["voxmedia", "Vox Media"], ["axios", "Axios"], ["vaynermedia", "VaynerMedia"],
  ["tripadvisor", "Tripadvisor"], ["hubspotjobs", "HubSpot"], ["lattice", "Lattice"], ["nerdwallet", "NerdWallet"],
  ["opendoor", "Opendoor"], ["compass", "Compass"], ["fanduel", "FanDuel"], ["natera", "Natera"],
  ["amplify", "Amplify"], ["aledade", "Aledade"], ["devoted", "Devoted Health"], ["omadahealth", "Omada Health"],
  ["tempus", "Tempus"], ["grailbio", "GRAIL"], ["insitro", "insitro"], ["recursionpharmaceuticals", "Recursion"],
  ["doximity", "Doximity"], ["talkspace", "Talkspace"], ["maven", "Maven Clinic"],
  ["hingehealth", "Hinge Health"], ["calm", "Calm"], ["headspace", "Headspace"], ["khanacademy", "Khan Academy"],
  ["teachforamerica", "Teach For America"], ["kippnyc", "KIPP NYC"],
  ["successacademycharterschools", "Success Academy"], ["guildeducation", "Guild"], ["outschool", "Outschool"],
  ["janestreet", "Jane Street"], ["point72", "Point72"], ["drweng", "DRW"], ["imc", "IMC Trading"],
  ["akunacapital", "Akuna Capital"], ["jumptrading", "Jump Trading"],
  ["towerresearchcapital", "Tower Research Capital"], ["virtu", "Virtu Financial"],
  ["wehrtyou", "Hudson River Trading"], ["schonfeld", "Schonfeld"],
  ["squarepointcapital", "Squarepoint Capital"], ["oldmissioncapital", "Old Mission"],
  ["aquaticcapitalmanagement", "Aquatic Capital"], ["addepar1", "Addepar"], ["mercury", "Mercury"],
  ["upstart", "Upstart"], ["lendingclub", "LendingClub"], ["creditkarma", "Credit Karma"], ["stord", "Stord"],
  ["shipbob", "ShipBob"], ["project44", "project44"], ["allbirds", "Allbirds"], ["everlane", "Everlane"],
  ["bombas", "Bombas"], ["cava", "CAVA"], ["daveshotchicken", "Dave's Hot Chicken"],
  ["shakeshack", "Shake Shack"], ["chewy", "Chewy"], ["bark", "BARK"], ["codeforamerica", "Code for America"],
  ["aclu", "ACLU"], ["wikimedia", "Wikimedia Foundation"], ["mozilla", "Mozilla"],
  ["theathletic", "The Athletic"], ["formenergy", "Form Energy"], ["fervoenergy", "Fervo Energy"],
  ["redwoodmaterials", "Redwood Materials"], ["arcadiacareers", "Arcadia"], ["aurorasolar", "Aurora Solar"],
  ["flyzipline", "Zipline"], ["astranis", "Astranis"], ["rocketlab", "Rocket Lab"], ["vast", "Vast"],
  ["planetlabs", "Planet Labs"], ["boomsupersonic", "Boom Supersonic"], ["apptronik", "Apptronik"],
  ["figureai", "Figure"], ["agilityrobotics", "Agility Robotics"], ["neuralink", "Neuralink"], ["xai", "xAI"],
  ["pagerduty", "PagerDuty"], ["sumologic", "Sumo Logic"], ["fastly", "Fastly"], ["newrelic", "New Relic"],
  ["rubrik", "Rubrik"], ["purestorage", "Pure Storage"], ["zscaler", "Zscaler"], ["tanium", "Tanium"],
  ["crunchyroll", "Crunchyroll"], ["grammarly", "Grammarly"], ["intercom", "Intercom"], ["webflow", "Webflow"],
  ["calendly", "Calendly"], ["smartsheet", "Smartsheet"], ["qualtrics", "Qualtrics"], ["celonis", "Celonis"],
  ["appliedintuition", "Applied Intuition"], ["coreweave", "CoreWeave"], ["cerebrassystems", "Cerebras"],
  ["togetherai", "Together AI"], ["nextdoor", "Nextdoor"], ["thumbtack", "Thumbtack"],
  ["taskrabbit", "Taskrabbit"], ["strava", "Strava"], ["classpass", "ClassPass"], ["vimeo", "Vimeo"],
  ["soundcloud", "SoundCloud"], ["gopro", "GoPro"], ["hellofresh", "HelloFresh"], ["blueapron", "Blue Apron"],
  ["goodrx", "GoodRx"], ["everquote", "EverQuote"], ["cargurus", "CarGurus"], ["carvana", "Carvana"],
  ["vroom", "Vroom"], ["getaround", "Getaround"], ["turo", "Turo"], ["bird", "Bird"], ["lime", "Lime"],
  ["sonder", "Sonder"], ["vacasa", "Vacasa"], ["evolvevacationrental", "Evolve"],
  ["hopper", "Hopper"], ["tripactions", "Navan"], ["seatgeek", "SeatGeek"], ["stubhubinc", "StubHub"],
  ["livenation", "Live Nation"], ["draftkings", "DraftKings"], ["scopely", "Scopely"], ["zynga", "Zynga"],
  ["nianticlabs", "Niantic"], ["bungie", "Bungie"], ["andela", "Andela"], ["sezzle", "Sezzle"],
  ["ziprecruiter", "ZipRecruiter"], ["indigoag", "Indigo Ag"], ["impossiblefoods", "Impossible Foods"],
  ["beyondmeat", "Beyond Meat"], ["misfitsmarket", "Misfits Market"], ["thrivemarket", "Thrive Market"],
  ["imperfectfoods", "Imperfect Foods"], ["equinox", "Equinox"], ["barrysbootcamp", "Barry's"],
  ["orangetheory", "Orangetheory"], ["ymcaofgreaterny", "YMCA of Greater New York"], ["givewell", "GiveWell"],
  ["urbaninstitute", "Urban Institute"],
];
const LEVER: Board[] = [
  ["palantir", "Palantir"], ["spotify", "Spotify"], ["veeva", "Veeva Systems"], ["matchgroup", "Match Group"],
  ["shieldai", "Shield AI"], ["zoox", "Zoox"], ["plaid", "Plaid"], ["ro", "Ro"], ["whoop", "WHOOP"],
  ["gopuff", "Gopuff"], ["wealthfront", "Wealthfront"], ["highspot", "Highspot"], ["outreach", "Outreach"],
  ["houzz", "Houzz"], ["metabase", "Metabase"], ["included", "Included Health"], ["15five", "15Five"],
  ["saronic", "Saronic"], ["swordhealth", "Sword Health"], ["pointclickcare", "PointClickCare"],
  ["voleon", "The Voleon Group"], ["belvederetrading", "Belvedere Trading"],
  ["activecampaign", "ActiveCampaign"], ["trueml", "TrueML"], ["anchorage", "Anchorage Digital"],
  ["rover", "Rover"], ["toptal", "Toptal"], ["jumpcloud", "JumpCloud"], ["beyondfinance", "Beyond Finance"],
  ["ltk", "LTK"], ["brillio", "Brillio"], ["nielsen", "Nielsen"],
  ["kitware", "Kitware"], ["aledade", "Aledade"], ["lyrahealth", "Lyra Health"], ["curology", "Curology"],
  ["everlywell", "Everlywell"], ["carbonhealth", "Carbon Health"], 
  ["logrocket", "LogRocket"], ["weedmaps", "Weedmaps"], 
  ["finix", "Finix Payments"], ["ethoslife", "Ethos"], ["attentive", "Attentive"], ["quantcast", "Quantcast"],
  ["sysdig", "Sysdig"], ["netflix", "Netflix"], 
  ["penumbrainc", "Penumbra"],
];
const ASHBY: Board[] = [
  ["openai", "OpenAI"], ["notion", "Notion"], ["ramp", "Ramp"], ["linear", "Linear"], ["cursor", "Cursor"],
  ["perplexity", "Perplexity"], ["replit", "Replit"], ["supabase", "Supabase"], ["posthog", "PostHog"],
  ["quora", "Quora"], ["vanta", "Vanta"], ["drata", "Drata"], ["modal", "Modal"], ["harvey", "Harvey"],
  ["sierra", "Sierra"], ["decagon", "Decagon"], ["elevenlabs", "ElevenLabs"], ["benchling", "Benchling"],
  ["airtable", "Airtable"], ["confluent", "Confluent"], ["patreon", "Patreon"], ["lemonade", "Lemonade"],
  ["snowflake", "Snowflake"], ["deel", "Deel"], ["whatnot", "Whatnot"], ["zip", "Zip"], ["plaid", "Plaid"],
  ["opendoor", "Opendoor"], ["anyscale", "Anyscale"], ["cohere", "Cohere"], ["langchain", "LangChain"],
  ["character", "Character.AI"], ["baseten", "Baseten"], ["mercor", "Mercor"], ["sardine", "Sardine"],
  ["hims-and-hers", "Hims & Hers"], ["ambiencehealthcare", "Ambience Healthcare"], ["abridge", "Abridge"],
  ["openevidence", "OpenEvidence"], ["tennr", "Tennr"], ["docker", "Docker"], ["1password", "1Password"],
  ["suno", "Suno"], ["cognition", "Cognition"], ["lovable", "Lovable"], ["vapi", "Vapi"], ["nabis", "Nabis"],
  ["commure", "Commure"], ["clickup", "ClickUp"], ["gorgias", "Gorgias"], ["watershed", "Watershed"],
  ["rula", "Rula"], ["kalshi", "Kalshi"], ["polymarket", "Polymarket"], ["crusoe", "Crusoe"],
  ["lambda", "Lambda"], ["writer", "Writer"], ["attentive", "Attentive"],
  ["clipboardhealth", "Clipboard Health"], ["finch", "Finch"], ["pylon", "Pylon"], ["hightouch", "Hightouch"],
  ["statsig", "Statsig"], ["warp", "Warp"], ["browserbase", "Browserbase"], ["mintlify", "Mintlify"],
  ["resend", "Resend"], ["knock", "Knock"],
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

// Category on The Muse -> our industry, used when the job title alone doesn't say.
const MUSE_CATEGORIES: Record<string, string> = {
  "Healthcare": "Healthcare",
  "Physical Assistant": "Healthcare",
  "Personal Care and Services": "Healthcare",
  "Retail": "Retail & E-commerce",
  "Food and Hospitality Services": "Aviation, Travel & Hospitality",
  "Entertainment and Travel Services": "Aviation, Travel & Hospitality",
  "Sports, Fitness, and Recreation": "Aviation, Travel & Hospitality",
  "Education": "Education",
  "Construction": "Construction & Engineering",
  "Installation, Maintenance, and Repairs": "Manufacturing & Industrial",
  "Manufacturing and Warehouse": "Manufacturing & Industrial",
  "Mechanic": "Manufacturing & Industrial",
  "Transportation and Logistics": "Operations & Supply Chain",
  "Cleaning and Facilities": "Operations & Supply Chain",
  "Business Operations": "Operations & Supply Chain",
  "Administration and Office": "Operations & Supply Chain",
  "Accounting and Finance": "Finance & Banking",
  "Customer Service": "Customer Support",
  "Sales": "Sales & Business Development",
  "Account Management": "Sales & Business Development",
  "Advertising and Marketing": "Marketing",
  "Media, PR, and Communications": "Marketing",
  "HR": "Human Resources",
  "Recruiting": "Human Resources",
  "Legal Services": "Legal",
  "Real Estate": "Real Estate & Property",
  "Energy Generation and Mining": "Oil & Gas & Energy",
  "Science and Engineering": "Construction & Engineering",
  "Social Services": "Other",
  "Protective Services": "Other",
  "Design and UX": "Design",
  "Data and Analytics": "Technology/Software/IT",
  "Computer and IT": "Technology/Software/IT",
};
const MUSE_PAGES_PER_CATEGORY = 12; // 20 jobs a page; about 400 requests a run
const MUSE_MAX_AGE_DAYS = 90;

const MAX_PER_COMPANY = 150; // keeps one giant from filling the site
const LIFETIME_DAYS = 7;
const STALE_AFTER_HOURS = 20;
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
  /** The source's own category, for titles that don't reveal the field. */
  industry?: string;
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
      company: j.company_name?.trim() || company, location,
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
};

async function ashby([slug, company]: Board): Promise<Row[]> {
  const data = await getJson<{ jobs?: AshbyJob[] }>(`https://api.ashbyhq.com/posting-api/job-board/${slug}`);
  return (data?.jobs ?? []).flatMap((j) => {
    const a = j.address?.postalAddress;
    const structured = [a?.addressLocality, a?.addressRegion, a?.addressCountry].filter(Boolean).join(", ");
    const raw = [j.location ?? "", ...(j.secondaryLocations ?? []).map((l) => l.location ?? "")].join(" | ");
    const location = normalizeUsLocation(raw) ?? normalizeUsLocation(structured);
    if (j.isListed === false || !location || !j.title || !j.jobUrl || !j.id) return [];
    return [{
      source: "ashby", source_job_id: `usa-as-${slug}-${j.id}`, title: j.title, company, location,
      apply_url: j.jobUrl, posted_at: isoDate(j.publishedAt),
      hint: `${raw} ${j.isRemote ? "remote" : ""} ${j.workplaceType ?? ""}`,
    }];
  });
}

type MuseJob = {
  id?: number;
  name?: string;
  company?: { name?: string };
  locations?: { name?: string }[];
  publication_date?: string;
  refs?: { landing_page?: string };
};

async function muse(category: string): Promise<Row[]> {
  const oldest = new Date(Date.now() - MUSE_MAX_AGE_DAYS * 86_400_000).toISOString();
  const rows: Row[] = [];
  for (let page = 0; page < MUSE_PAGES_PER_CATEGORY; page++) {
    const query = new URLSearchParams({ category, page: String(page), descending: "true" });
    const data = await getJson<{ results?: MuseJob[]; page_count?: number }>(`https://www.themuse.com/api/public/jobs?${query}`);
    const results = data?.results ?? [];
    for (const j of results) {
      const raw = (j.locations ?? []).map((l) => l.name ?? "").join(" | ");
      const location = normalizeUsLocation(raw);
      const posted_at = isoDate(j.publication_date);
      if (!location || !j.id || !j.name || !j.company?.name || !j.refs?.landing_page) continue;
      if (posted_at && posted_at < oldest) continue;
      rows.push({
        source: "themuse", source_job_id: `usa-tm-${j.id}`, title: j.name, company: j.company.name, location,
        apply_url: j.refs.landing_page, posted_at, hint: raw, industry: MUSE_CATEGORIES[category],
      });
    }
    if (results.length === 0 || page + 1 >= (data?.page_count ?? 0)) break;
  }
  return rows;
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

function industryOf(r: Row): string {
  const fromTitle = inferIndustry(r.title, r.company);
  return fromTitle === "Other" && r.industry ? r.industry : fromTitle;
}

export type CrawlResult =
  | { crawled: false; reason: string }
  | { crawled: true; found: number; stored: number; bySource: Record<string, number>; emptyBoards: string[]; errors: string[] };

/**
 * force: a person asked for it (the seed link), so the last crawl only has to be
 * half an hour old. Metered Jooble searches still run at most once a day.
 */
export async function crawlUsaJobs(admin: SupabaseClient, { force = false } = {}): Promise<CrawlResult> {
  // Claim the run first (same lock as the Gulf refresh), so two visitors or a
  // visitor and the cron can't both crawl.
  const now = new Date();
  const dayOld = new Date(now.getTime() - STALE_AFTER_HOURS * 3_600_000).toISOString();
  const staleBefore = force ? new Date(now.getTime() - FORCED_AFTER_MINUTES * 60_000).toISOString() : dayOld;
  const { data: meta } = await admin.from("job_cache_meta").select("last_refreshed_at").eq("site", "usa").maybeSingle();
  const joobleDue = !meta?.last_refreshed_at || new Date(meta.last_refreshed_at).toISOString() < dayOld;
  const { data: claimed, error: claimError } = await admin
    .from("job_cache_meta")
    .update({ last_refreshed_at: now.toISOString() })
    .eq("site", "usa")
    .or(`last_refreshed_at.is.null,last_refreshed_at.lt.${staleBefore}`)
    .select("site");
  if (claimError) return { crawled: false, reason: claimError.message };
  if (!claimed?.length) return { crawled: false, reason: force ? `already updated in the last ${FORCED_AFTER_MINUTES} minutes` : "already updated today" };

  const emptyBoards: string[] = [];
  const crawlBoards = async (name: string, boards: Board[], fetcher: (b: Board) => Promise<Row[]>) => {
    const results = await pooled(boards, 10, fetcher);
    results.forEach((r, i) => r.length === 0 && emptyBoards.push(`${name}:${boards[i][0]}`));
    return results.flat();
  };
  const key = process.env.JOOBLE_API_KEY;
  const day = Math.floor(now.getTime() / 86_400_000);
  const [gh, lv, as, tm, jo] = await Promise.all([
    crawlBoards("greenhouse", GREENHOUSE, greenhouse),
    crawlBoards("lever", LEVER, lever),
    crawlBoards("ashby", ASHBY, ashby),
    pooled(Object.keys(MUSE_CATEGORIES), 6, muse).then((r) => r.flat()),
    key && joobleDue ? pooled(joobleSearches(day), 3, (s) => jooble(key, s)).then((r) => r.flat()) : [],
  ]);

  const found = [...gh, ...lv, ...as, ...tm, ...jo];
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

  return {
    crawled: true,
    found: found.length,
    stored,
    bySource: { greenhouse: gh.length, lever: lv.length, ashby: as.length, themuse: tm.length, jooble: jo.length },
    emptyBoards,
    errors,
  };
}

export const USA_LOCATIONS = US_STATE_NAMES;
