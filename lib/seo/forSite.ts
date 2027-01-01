import { SITES, type Site } from "@/lib/site/config";
import { PLACES, type Place } from "./places";
import { GUIDES, type Guide } from "./guides";
import { HOME_FAQ, type FaqItem } from "./homeFaq";
import { SEO_UI, type SeoUi } from "./ui";
import type { Category } from "./categories";
import type { SeoLocale } from "./site";
import { USA_PLACES } from "./usa/places";
import { USA_GUIDES } from "./usa/guides";
import { MORE_USA_GUIDES } from "./usa/moreGuides";
import { USA_HOME_FAQ } from "./usa/homeFaq";
import { USA_UI } from "./usa/ui";

// Everything the public SEO pages need for one site, so a page asks for
// `seoFor(await getSite())` once and never mixes the two sites' content.

/** Americans search for a "resume"; the shared copy says "CV". */
const usWording = (text: string) => text.replace(/\bCV(s?)\b/g, "resume$1");

/** A field's application tips, without the Gulf-only ones on the USA site. */
export function tipsFor(site: Site, category: Category, locale: SeoLocale): string[] {
  const tips = category.tips[locale];
  if (site.id === "gulf") return tips;
  return tips.filter((tip) => !/Arabic|عربي/.test(tip)).map(usWording);
}

/** Swaps the brand name in every string an object holds or its functions return. */
export function withBrand<T extends object>(copy: T, site: Site): T {
  if (site.id === "gulf") return copy;
  const swap = (v: unknown): unknown => {
    if (typeof v === "string") return usWording(v.replaceAll(SITES.gulf.name, site.name));
    if (Array.isArray(v)) return v.map(swap);
    if (typeof v === "function") return (...args: unknown[]) => swap(v(...args));
    return v;
  };
  return Object.fromEntries(Object.entries(copy).map(([k, v]) => [k, swap(v)])) as T;
}

export type SiteSeo = {
  site: Site;
  places: Place[];
  countries: Place[];
  cities: Place[];
  guides: Guide[];
  getPlace: (slug: string) => Place | undefined;
  citiesOf: (slug: string) => Place[];
  getGuide: (slug: string) => Guide | undefined;
  faq: Record<SeoLocale, FaqItem[]>;
  ui: Record<SeoLocale, SeoUi>;
  absoluteUrl: (path: string) => string;
};

function create(site: Site): SiteSeo {
  const usa = site.id === "usa";
  const places = usa ? USA_PLACES : PLACES;
  const guides = usa ? [...USA_GUIDES, ...MORE_USA_GUIDES] : GUIDES;
  const cities = places.filter((p) => p.kind === "city");
  return {
    site,
    places,
    cities,
    countries: places.filter((p) => p.kind === "country"),
    guides,
    getPlace: (slug) => places.find((p) => p.slug === slug),
    citiesOf: (slug) => cities.filter((c) => c.parent === slug),
    getGuide: (slug) => guides.find((g) => g.slug === slug),
    faq: usa ? USA_HOME_FAQ : HOME_FAQ,
    ui: usa
      ? {
          en: withBrand({ ...SEO_UI.en, ...USA_UI.en }, site),
          ar: withBrand({ ...SEO_UI.ar, ...USA_UI.ar }, site),
        }
      : SEO_UI,
    absoluteUrl: (path) => `${site.url}${path.startsWith("/") ? path : `/${path}`}`,
  };
}

const bySite = { gulf: create(SITES.gulf), usa: create(SITES.usa) };

export function seoFor(site: Site): SiteSeo {
  return bySite[site.id];
}
