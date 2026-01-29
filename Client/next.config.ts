import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "xalesassets.sgp1.digitaloceanspaces.com",
      },
    ],
  },
};

export default nextConfig;
