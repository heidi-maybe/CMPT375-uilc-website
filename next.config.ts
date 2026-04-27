import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The airtable npm package is CommonJS and bundles cleanly only when
  // Next leaves it external instead of trying to inline it into the
  // serverless function. Without this, the Airtable client silently
  // throws on Vercel and the equipment page renders empty.
  serverExternalPackages: ["airtable"],
};

export default nextConfig;
