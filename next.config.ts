import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep request-time workshop metadata in the initial head for every visitor.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
