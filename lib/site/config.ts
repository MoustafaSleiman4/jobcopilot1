// Two sites run from this one deployment: GulfJobCopilot and
// AmericaJobCopilot. They share the database, accounts, Pro plan, Stripe and
// AI keys; the web address decides which brand, jobs and content a visitor
// gets. Rows that belong to one site carry a `site` column with these ids.
//
// Server code: `await getSite()` (lib/site/server.ts).
// Client components: `useSite()` (lib/site/client.tsx).

export type SiteId = "gulf" | "usa";

export type Site = {
  id: SiteId;
  name: string;
  /** Logo wordmark, split where the accent colour starts. */
  wordmark: [string, string];
  url: string;
  /** Short name for admin emails: "New USA Pro subscriber". */
  label: string;
  /** Display name plus the verified Resend address. */
  emailFrom: string;
  logoMark: string;
  appleIcon: string;
  favicon: string;
  themeColor: string;
  /** Whish is a Lebanese wallet; the USA site takes Stripe only. */
  whish: boolean;
  /** Homepage quotes and social pages exist for this site. */
  testimonials: boolean;
  socialLinks: boolean;
};

const clean = (url: string) => url.replace(/\/$/, "");
const SENDER = "invites@mail.gulfjobcopilot.com";

export const SITES: Record<SiteId, Site> = {
  gulf: {
    id: "gulf",
    name: "GulfJobCopilot",
    wordmark: ["Gulf", "JobCopilot"],
    url: clean(process.env.NEXT_PUBLIC_APP_URL || "https://gulfjobcopilot.com"),
    label: "Gulf",
    emailFrom: `GulfJobCopilot <${SENDER}>`,
    logoMark: "/logo-mark.png",
    appleIcon: "/apple-touch-icon.png",
    favicon: "/favicon.ico",
    themeColor: "#059669",
    whish: true,
    testimonials: true,
    socialLinks: true,
  },
  usa: {
    id: "usa",
    name: "AmericaJobCopilot",
    wordmark: ["America", "JobCopilot"],
    // When the site gets its own domain, set NEXT_PUBLIC_USA_APP_URL in Vercel.
    url: clean(process.env.NEXT_PUBLIC_USA_APP_URL || "https://americajobcopilot.work"),
    label: "USA",
    // Sent from the Gulf domain until americajobcopilot.work is verified in Resend.
    emailFrom: `AmericaJobCopilot <${SENDER}>`,
    logoMark: "/usa/logo-mark.png",
    appleIcon: "/usa/apple-touch-icon.png",
    favicon: "/usa/icon.png",
    themeColor: "#1d3f8f",
    whish: false,
    testimonials: false,
    socialLinks: false,
  },
};

export function isSiteId(value: unknown): value is SiteId {
  return value === "gulf" || value === "usa";
}

/**
 * The site a member knows, for emails about someone on the other one: the
 * network is shared, so a Gulf member can hear from a USA member and should
 * still get a GulfJobCopilot email.
 */
export function siteForMember(memberSites: unknown, current: Site): Site {
  const known = Array.isArray(memberSites) ? memberSites.filter(isSiteId) : [];
  return known.length === 0 || known.includes(current.id) ? current : SITES[known[0]];
}

export function siteFromHost(host: string | null | undefined): Site {
  // "americagulf" was the first address and still redirects here.
  if (!host) return SITES.gulf;
  // Its current address too, so that a new one only needs NEXT_PUBLIC_USA_APP_URL.
  const own = new URL(SITES.usa.url).hostname;
  const name = host.split(":")[0].toLowerCase();
  return name === own || name === `www.${own}` || /americajob|americagulf/i.test(host) ? SITES.usa : SITES.gulf;
}
