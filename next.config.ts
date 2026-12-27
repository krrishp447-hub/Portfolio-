import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Covers for YouTube links in data/showcase.ts.
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
};

export default nextConfig;
