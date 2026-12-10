/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default nextConfig;
