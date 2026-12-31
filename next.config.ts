import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/matrix", destination: "/", permanent: true }];
  },
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api-v2.encore.moe",
        port: "",
        pathname: "/resource/**",
      },
      {
        protocol: "https",
        hostname: "api.encore.moe",
        port: "",
        pathname: "/resource/**",
      },
    ],
  },
};

export default nextConfig;
