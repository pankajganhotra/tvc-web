import type { NextConfig } from "next";

// Pure static site: every page is prerendered, photos never leave the browser.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ["@tvc/seo"],
};

export default nextConfig;
