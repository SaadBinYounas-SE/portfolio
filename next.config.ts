import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work/yelpscraper", destination: "/work/prospect-engine", permanent: true },
      { source: "/work/sidago-airtable", destination: "/work/sidago-crm", permanent: true },
      { source: "/work/ai-restaurant", destination: "/work", permanent: true },
      { source: "/work/airtable-sheets-sync", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
