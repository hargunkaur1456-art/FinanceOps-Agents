import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // better-sqlite3 is a native module: load it from node_modules at runtime instead of bundling it.
  serverExternalPackages: ["better-sqlite3", "playwright-core"],
  // The view-only demo (lib/demo.ts) copies demo/maple-demo.db at start; ship it with every server function.
  outputFileTracingIncludes: { "/**": ["./demo/**/*"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
