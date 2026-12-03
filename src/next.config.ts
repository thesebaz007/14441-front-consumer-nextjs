import type { NextConfig } from "next";

// Build once, promote: the same bundle runs in dev, qa and prod.
// Environment-specific values are read at request time (process.env), never baked in.
const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
