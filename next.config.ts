import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    resolveAlias: {
      // Prevent Client Component SSR from resolving @base-org/account's Node entry,
      // which pulls in @coinbase/cdp-sdk and optional @x402/* peer dependencies.
      "@base-org/account": "@base-org/account/browser",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
