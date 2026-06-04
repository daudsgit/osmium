import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Allow larger admin image uploads (images are also compressed client-side).
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
