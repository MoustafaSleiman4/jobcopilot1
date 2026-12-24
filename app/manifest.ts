import type { MetadataRoute } from "next";
import { getSite } from "@/lib/site/server";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSite();
  return {
    name: site.name,
    short_name: site.name,
    description:
      site.id === "usa"
        ? "AI-powered job search and resume tools for the United States."
        : "AI-powered job search and resume tools for the Gulf, Lebanon and the Middle East.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: site.themeColor,
    icons: [
      { src: site.logoMark, sizes: "512x512", type: "image/png" },
      { src: site.appleIcon, sizes: "180x180", type: "image/png" },
    ],
  };
}
