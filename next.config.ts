import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // No page uses next/image, so its server that fetches and converts pictures
  // from any address is left off. Set this up again before using it.
  images: { unoptimized: true },
  poweredByHeader: false,
  // The USA site's first address. Every old link opens the same page at the new
  // one, which is also how Google moves what it knows. Left alone: /api, so calls
  // from pages still open don't break, and Google's file that proves who owns the
  // old address, which its "Change of Address" needs.
  async redirects() {
    return [
      // Search engines send no language, and get the old homepage's new address in one step.
      {
        source: "/",
        has: [{ type: "host", value: "(www\\.)?americajobcopilot\\.work" }],
        missing: [{ type: "header", key: "accept-language" }],
        destination: "https://statewisejobs.com/en",
        permanent: true,
      },
      {
        source: "/:path((?!api/|_next/|_vercel/|google[0-9a-f]+\\.html).*)",
        has: [{ type: "host", value: "(www\\.)?americajobcopilot\\.work" }],
        destination: "https://statewisejobs.com/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Other sites can't show these pages in a frame and trick people into clicking.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), geolocation=(), payment=(self)" },
        ],
      },
    ];
  },
  // pdf-parse (used by /api/resume/parse) bundles pdfjs-dist, which loads a
  // separate pdf.worker.mjs file at runtime. Left to Next's bundler, that
  // worker file doesn't get copied into the server output and resume
  // uploads fail with "Setting up fake worker failed". Marking it (and its
  // native canvas dependency) external makes Next require it straight from
  // node_modules at runtime instead of bundling it.
  serverExternalPackages: ["pdf-parse", "@napi-rs/canvas"],
};

export default withNextIntl(nextConfig);
