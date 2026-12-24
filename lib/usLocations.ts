// Turns the many ways US job boards write a location ("Austin, TX", "US-CA-Menlo
// Park", "NYC or Remote") into one format, "City, State" with full state names
// joined by " | ", so filters and the state / city pages can match reliably.

export const US_STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
  CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky",
  LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire",
  NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota",
  OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island",
  SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

export const US_STATE_NAMES = Object.values(US_STATES).sort();

const STATE_BY_NAME = new Map(US_STATE_NAMES.map((n) => [n.toLowerCase(), n]));

// Written without a state often enough to be worth knowing.
const CITY_ALIASES: Record<string, string> = {
  "new york": "New York, New York", "new york city": "New York, New York", nyc: "New York, New York",
  manhattan: "New York, New York", brooklyn: "Brooklyn, New York",
  "san francisco": "San Francisco, California", "san francisco bay area": "San Francisco, California",
  "bay area": "San Francisco, California", sf: "San Francisco, California",
  "south san francisco": "South San Francisco, California", oakland: "Oakland, California",
  "palo alto": "Palo Alto, California", "mountain view": "Mountain View, California",
  "menlo park": "Menlo Park, California", sunnyvale: "Sunnyvale, California",
  "san mateo": "San Mateo, California", "redwood city": "Redwood City, California",
  "santa clara": "Santa Clara, California", "san jose": "San Jose, California",
  "los angeles": "Los Angeles, California", "san diego": "San Diego, California",
  seattle: "Seattle, Washington", bellevue: "Bellevue, Washington", austin: "Austin, Texas",
  dallas: "Dallas, Texas", houston: "Houston, Texas", chicago: "Chicago, Illinois",
  boston: "Boston, Massachusetts", denver: "Denver, Colorado", boulder: "Boulder, Colorado",
  atlanta: "Atlanta, Georgia", miami: "Miami, Florida", philadelphia: "Philadelphia, Pennsylvania",
  pittsburgh: "Pittsburgh, Pennsylvania", phoenix: "Phoenix, Arizona", detroit: "Detroit, Michigan",
  nashville: "Nashville, Tennessee", "salt lake city": "Salt Lake City, Utah",
  "washington dc": "Washington, District of Columbia", "washington d.c.": "Washington, District of Columbia",
};

// Two-letter codes are also country codes ("Berlin, DE", "Bangalore, IN",
// "Toronto, CA"), and Georgia is also a country.
const FOREIGN_CITY =
  /^(bangalore|bengaluru|(new )?delhi|mumbai|hyderabad|pune|chennai|gurgaon|gurugram|noida|berlin|munich|hamburg|frankfurt|cologne|düsseldorf|bogot[aá]|medell[ií]n|tel[- ]aviv.*|herzliya|haifa|jerusalem|toronto|vancouver|montr[eé]al|ottawa|calgary|waterloo|casablanca|rabat|buenos aires|jakarta|tirana|tbilisi|panama city, panama)$/i;

const COUNTRY = /^(united states( of america)?|usa|us|u\.s\.a?\.?|america)$/i;

function parseOne(raw: string): string | null {
  const text = raw.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  // "US-CA-Menlo Park", "US, TX, Austin"
  const coded = /^(?:usa?|united states)\s*[-,]\s*([A-Z]{2})\s*[-,]\s*(.+)$/i.exec(text);
  if (coded && US_STATES[coded[1].toUpperCase()]) {
    return `${coded[2].trim()}, ${US_STATES[coded[1].toUpperCase()]}`;
  }

  const parts = text
    .split(/,|\s[-–—]\s/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(remote|hybrid|on-?site|in-?office|hq|headquarters)$/i.test(p));
  const inUs = parts.some((p) => COUNTRY.test(p));
  const rest = parts.filter((p) => !COUNTRY.test(p));

  if (rest.length === 0) return inUs ? "United States" : null;
  if (FOREIGN_CITY.test(rest[0])) return null;

  // "City, ST 78701" / "City, State". Only the part right after the city can be
  // the state, which keeps "Toronto, ON, CA" out.
  if (rest.length >= 2) {
    const token = rest[1].replace(/\s+\d{5}(-\d{4})?$/, "").replace(/\./g, "");
    const state = US_STATES[token] ?? STATE_BY_NAME.get(token.toLowerCase());
    if (state) return `${rest[0]}, ${state}`;
    if (!inUs) return null;
  }

  const first = rest[0].replace(/\s+office$/i, "");
  const known = CITY_ALIASES[first.toLowerCase()];
  if (known) return known;
  const state = STATE_BY_NAME.get(first.toLowerCase()) ?? (inUs ? US_STATES[first] : undefined);
  if (state && first.toLowerCase() !== "georgia") return state;
  if (state && inUs) return state;
  return inUs ? "United States" : null;
}

/** null when no part of the location is in the United States. */
export function normalizeUsLocation(raw: string): string | null {
  const remote = /\bremote\b/i.test(raw);
  // Lowercase "or" only: "Portland, OR" is Oregon.
  const pieces = raw.split(/\s*[;|\/•\n]\s*|\s+(?:or|and)\s+/).filter(Boolean);
  const found = new Set<string>();
  for (const piece of pieces) {
    // "Remote US", "US Remote", "Remote - United States", "Remote (US)"
    if (remote && /\b(us|usa|u\.s\.?|united states)\b/i.test(piece) && !/,/.test(piece)) {
      const place = parseOne(piece.replace(/\bremote\b/gi, " ").replace(/[()\-–—:]/g, " "));
      found.add(place ?? "United States");
      continue;
    }
    const place = parseOne(piece);
    if (place) found.add(place);
  }
  if (found.size === 0) return null;
  if (found.size > 1) found.delete("United States");
  return [...found].slice(0, 4).join(" | ");
}

/**
 * ILIKE patterns (% wildcard) that match a state in the normalized format
 * without "Virginia" also catching "West Virginia" or "Kansas" "Arkansas".
 */
export function usStateTerms(state: string): string[] {
  return [state, `%, ${state}`, `%, ${state} |%`, `${state} |%`, `%| ${state}`, `%| ${state} |%`];
}

export function usCityTerms(city: string, state: string): string[] {
  const full = `${city}, ${state}`;
  return [full, `${full} |%`, `%| ${full}`, `%| ${full} |%`];
}

export function isInUsState(location: string, state: string): boolean {
  return location.split(" | ").some((l) => l === state || l.endsWith(`, ${state}`));
}
