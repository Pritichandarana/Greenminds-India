import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Blog featured images can point at any HTTPS host (admin-managed),
    // plus local /uploads/* files served from public/.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
