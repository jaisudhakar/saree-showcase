/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Relative asset URLs in the built site, so out/ works from a domain root, a subfolder,
  // or opened straight from disk (file://). Dev server keeps normal absolute paths.
  assetPrefix: process.env.NODE_ENV === "production" ? "./" : undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default nextConfig;
