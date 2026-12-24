"use client";

import { createContext, useContext, type ReactNode } from "react";
import { SITES, type Site, type SiteId } from "./config";

const SiteContext = createContext<Site>(SITES.gulf);

export function SiteProvider({ id, children }: { id: SiteId; children: ReactNode }) {
  return <SiteContext.Provider value={SITES[id]}>{children}</SiteContext.Provider>;
}

export function useSite(): Site {
  return useContext(SiteContext);
}
