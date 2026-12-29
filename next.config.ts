import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AGENTS.md is maintained by hand, so `next dev` must not write to it.
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  // The contact page became the last section of the home page.
  redirects: () => [{ source: "/contact", destination: "/#contact", permanent: false }],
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
