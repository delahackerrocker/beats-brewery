import type { NextConfig } from "next";

const isProductionBuild = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist",
  trailingSlash: true,
  basePath: isProductionBuild ? "/beats-brewery" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
