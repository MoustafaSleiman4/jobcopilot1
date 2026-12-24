import { headers } from "next/headers";
import { siteFromHost, type Site } from "./config";

/** The site this request came in on. Server Components and route handlers only. */
export async function getSite(): Promise<Site> {
  const h = await headers();
  return siteFromHost(h.get("x-forwarded-host") ?? h.get("host"));
}
