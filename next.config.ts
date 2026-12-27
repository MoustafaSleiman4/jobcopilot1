import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // No page uses next/image, so its server that fetches and converts pictures
  // from any address is left off. Set this up again before using it.
  images: { unoptimized: true },
  poweredByHeader: false,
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
