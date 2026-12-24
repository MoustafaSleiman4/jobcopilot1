import type { SiteId } from "@/lib/site/config";
import { LOCATIONS, LOCATION_ALIASES } from "@/lib/jobSources";
import { US_STATE_NAMES, isInUsState } from "@/lib/usLocations";

/** The location filter's options: countries on the Gulf site, states on the USA one. */
export function siteLocations(site: SiteId): string[] {
  return site === "usa" ? US_STATE_NAMES : LOCATIONS;
}

/**
 * Does a job's location text belong to one of those options? Loose on the Gulf
 * site ("Dubai, UAE" is the United Arab Emirates), exact on the USA site so
 * "Virginia" doesn't match "West Virginia".
 */
export function isInLocation(site: SiteId, jobLocation: string, wanted: string): boolean {
  if (site === "usa") return isInUsState(jobLocation, wanted);
  const text = jobLocation.toLowerCase();
  return [wanted.toLowerCase(), ...(LOCATION_ALIASES[wanted] ?? [])].some((n) => text.includes(n));
}
