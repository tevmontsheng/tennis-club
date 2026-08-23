import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/tennis-club",
  images: { unoptimized: true },
};

export default nextConfig;
