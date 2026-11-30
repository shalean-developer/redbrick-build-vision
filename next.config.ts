import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: "/b/team-edlick",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
