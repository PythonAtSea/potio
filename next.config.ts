import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "minecraft.wiki",
      },
    ],
  },
};

export default nextConfig;
