import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { SITES } from "@/lib/site/config";
import { getSite } from "@/lib/site/server";
import { routing } from "./routing";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/**
 * Builds a second site's messages from the shared ones: the overlay replaces
 * the text that differs (messages/usa/*.json), and the brand name is swapped
 * everywhere else, so new strings only have to be written once. Overlay keys
 * may be array indexes ("bullets": { "1": "…" }).
 */
function forSite(base: Json, overlay: Json | undefined, name: string): Json {
  if (typeof overlay === "string" || Array.isArray(overlay)) return overlay;
  if (typeof base === "string") return base.replaceAll(SITES.gulf.name, name);
  const over = (overlay ?? {}) as Record<string, Json>;
  if (Array.isArray(base)) return base.map((item, i) => forSite(item, over[String(i)], name));
  if (base && typeof base === "object") {
    const keys = new Set([...Object.keys(base), ...Object.keys(over)]);
    return Object.fromEntries([...keys].map((k) => [k, k in base ? forSite(base[k], over[k], name) : over[k]]));
  }
  return base;
}

const built = new Map<string, Json>();

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const site = await getSite();

  const base = (await import(`../messages/${locale}.json`)).default;
  if (site.id === "gulf") return { locale, messages: base };

  let messages = built.get(locale);
  if (!messages) {
    const overlay = (await import(`../messages/${site.id}/${locale}.json`)).default;
    messages = forSite(base as Json, overlay as Json, site.name);
    built.set(locale, messages);
  }
  return { locale, messages: messages as typeof base };
});
