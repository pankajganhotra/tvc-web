/** @type {import("next").NextConfig} */
// trailingSlash keeps /privacy-policy/ and /terms/ exactly as Google Play links them.
const nextConfig = { trailingSlash: true, transpilePackages: ["@tvc/seo"] };
export default nextConfig;
