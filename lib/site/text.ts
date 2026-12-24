import { SITES, type Site } from "./config";

// Emails and AI prompts are written once, for the Gulf site. This rewrites them
// for the USA one, longest phrases first.
const USA_PHRASES: [from: string | RegExp, to: string][] = [
  ["the Gulf & MEA's professional network", "a professional network for the US"],
  ["for the Gulf, Lebanon &amp; MEA", "for the United States"],
  ["for the Gulf, Lebanon & MEA", "for the United States"],
  ["across the Gulf, Lebanon &amp; MEA", "across the United States"],
  ["across the Gulf, Lebanon & MEA", "across the United States"],
  ["for the Gulf &amp; MEA job market", "for the US job market"],
  ["for the Gulf & MEA job market", "for the US job market"],
  ["for the Gulf &amp; MEA", "for the United States"],
  ["for the Gulf & MEA", "for the United States"],
  ["the Gulf, Levant, and wider MEA region", "the United States"],
  ["the Gulf, Levant, and wider MEA job market", "the US job market"],
  ["peers across the region", "peers across the country"],
  ["GULFJOBCOPILOT", "AMERICAGULFCOPILOT"],
  [/\bacross the Gulf\b/g, "across the US"],
  [/\bacross Gulf\b/g, "across US"],
  [/\bin the Gulf\b/g, "in the US"],
  [/\bin Gulf\b/g, "in US"],
  [/\bby Gulf\b/g, "by US"],
  [/\bMany Gulf\b/g, "Many US"],
  // Email colours: emerald and gold become navy and red.
  ["#065f46", "#1d3f8f"],
  ["#059669", "#b22234"],
  ["#d1fae5", "#dbe4fb"],
  ["#a97a1e", "#b22234"],
];

export function textForSite(site: Site, text: string): string {
  if (site.id === "gulf") return text;
  const phrased = USA_PHRASES.reduce(
    (t, [from, to]) => (typeof from === "string" ? t.replaceAll(from, to) : t.replace(from, to)),
    text
  );
  return phrased.replaceAll(SITES.gulf.name, site.name).replaceAll("https://gulfjobcopilot.com", site.url);
}

/** Keeps the verified address of the configured sender but shows the site's own name. */
export function senderForSite(site: Site, configured: string | undefined): string {
  if (!configured) return site.emailFrom;
  if (site.id === "gulf") return configured;
  return `${site.name} <${configured.match(/<(.+)>/)?.[1] ?? configured}>`;
}
