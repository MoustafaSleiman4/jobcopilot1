import { SITES } from "@/lib/site/config";
import { getSite } from "@/lib/site/server";

// Short description of each site for AI assistants (llmstxt.org).
const TEXT = {
  gulf: `# GulfJobCopilot

> GulfJobCopilot is a bilingual (Arabic/English) job-search platform for Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and Lebanon. It brings job openings from many sources into one place and adds an AI resume builder, cover letters, an application tracker and a career assistant.

Free accounts can build a resume and browse jobs. Pro ($9.99/month or $99.90/year) adds applying through GulfJobCopilot, cover letters, reports, certifications and auto-apply.

## Main pages
- [Home (English)](https://gulfjobcopilot.com/en)
- [Home (Arabic)](https://gulfjobcopilot.com/ar)
- [Jobs by country](https://gulfjobcopilot.com/en/jobs)
- [Career guides](https://gulfjobcopilot.com/en/guides)
- [Pricing](https://gulfjobcopilot.com/en/pricing)
- [Help](https://gulfjobcopilot.com/en/help)

## Sitemap
- [sitemap.xml](https://gulfjobcopilot.com/sitemap.xml)
`,
  usa: `# StatewiseJobs

> StatewiseJobs is a bilingual (English/Arabic) job-search platform for people looking for work in the United States. It brings job openings from many sources into one place and adds an AI resume builder, cover letters, an application tracker and a career assistant.

Anyone can browse jobs and read the full descriptions. A free account includes one resume with an AI enhancement. Applying is part of Pro ($9.99/month or $99.90/year), which adds unlimited applications, one-click apply, cover letters, reports, certifications and auto-apply.

## Main pages
- [Home (English)](${SITES.usa.url}/en)
- [Home (Arabic)](${SITES.usa.url}/ar)
- [Jobs by state](${SITES.usa.url}/en/jobs)
- [Career guides](${SITES.usa.url}/en/guides)
- [Pricing](${SITES.usa.url}/en/pricing)
- [Help](${SITES.usa.url}/en/help)

## Sitemap
- [sitemap.xml](${SITES.usa.url}/sitemap.xml)
- [sitemap-jobs.xml](${SITES.usa.url}/sitemap-jobs.xml): every open job
`,
};

export async function GET() {
  return new Response(TEXT[(await getSite()).id], { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
