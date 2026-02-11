import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["http://127.0.0.1", "http://localhost"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "verlo.finance",
      },
    ],
  },
};

export default nextConfig;
