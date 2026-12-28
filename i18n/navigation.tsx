import type { ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

const navigation = createNavigation(routing);

export const { redirect, usePathname, useRouter, getPathname } = navigation;

/**
 * Links don't load the next page ahead of time unless asked (prefetch={null} is
 * Next's own default). Googlebot runs that preloading too: on a page with 60 links
 * it fetched 60 hidden "?_rsc=" copies, 84% of its visits to a new site, instead
 * of real pages.
 */
export function Link({ prefetch = false, ...props }: ComponentProps<typeof navigation.Link>) {
  return <navigation.Link prefetch={prefetch} {...props} />;
}
