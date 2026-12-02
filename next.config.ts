// next.config.ts
import type { NextConfig } from "next";

// GitHub Actions sets GITHUB_ACTIONS=true. Only then do we use the repo-name path.
const basePath = process.env.GITHUB_ACTIONS === "true" ? "/ShipYard" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;