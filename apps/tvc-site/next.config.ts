import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@tvc/seo"],
  // Registry JSON is read with fs; ship it with server functions for any on-demand render.
  outputFileTracingIncludes: { "/**": ["./.registry/apps/**/*", "./.registry/shared/**/*"] },
  async redirects() {
    // The app list moved to the portfolio. /apps/<slug>/* (policy pages Play links to) is untouched.
    return [
      { source: "/apps", destination: "/work", permanent: true },
      { source: "/work/live-pill", destination: "/apps/pill", permanent: true },
      // Shagun links already sent to guests, and the ones the app still makes. Never remove.
      { source: "/lifafa/:path*", destination: "https://lifafa.thevibecoder.co.in/:path*", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/.well-known/assetlinks.json", destination: "/assetlinks" },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
