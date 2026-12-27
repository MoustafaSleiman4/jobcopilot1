/** Sources whose jobs get a page: the employer's own board, with its full text. */
const PAGE_SOURCES = ["greenhouse", "lever", "ashby"];

export function hasJobPage(site: string, source: string | null): boolean {
  return site === "usa" && !!source && PAGE_SOURCES.includes(source);
}

function slugify(text: string): string {
  return text.normalize("NFKD").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Employer name as people search it: "DoorDash USA" is DoorDash, "Gusto, Inc." is Gusto. */
export function employerName(company: string): string {
  return company.replace(/,?\s+(?:inc|llc|ltd|corp|corporation|usa)\.?$/i, "").trim();
}

export const employerSlug = (company: string) => slugify(employerName(company));

/** Locale-less path of a job's own page. Only the 12 characters at the end identify it. */
export function jobPath(job: { id: string; title: string; company: string | null }): string {
  const words = slugify(`${job.title} ${job.company ?? ""}`).slice(0, 80).replace(/-+$/, "");
  return `/jobs/view/${words ? `${words}-` : ""}${job.id.replaceAll("-", "").slice(0, 12)}`;
}

/** The first and last id a page address can mean, or null when it isn't one. */
export function jobIdRange(slug: string): [from: string, to: string] | null {
  const m = /(?:^|-)([0-9a-f]{8})([0-9a-f]{4})$/.exec(slug);
  if (!m) return null;
  const start = `${m[1]}-${m[2]}`;
  return [`${start}-0000-0000-000000000000`, `${start}-ffff-ffff-ffffffffffff`];
}
