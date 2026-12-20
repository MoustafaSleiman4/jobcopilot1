import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GulfJobCopilot",
    short_name: "GulfJobCopilot",
    description: "AI-powered job search and resume tools for the Gulf, Lebanon and the Middle East.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#059669",
    icons: [
      { src: "/logo-mark.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
