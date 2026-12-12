import type { NextConfig } from "next";

const insforgeHost = (() => {
  try {
    return new URL(
      process.env.NEXT_PUBLIC_INSFORGE_URL ?? "https://gmrnr877.eu-central.insforge.app"
    ).hostname;
  } catch {
    return "gmrnr877.eu-central.insforge.app";
  }
})();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: insforgeHost,
      },
      {
        protocol: "https",
        hostname: "cdn.insforge.dev",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
};

export default nextConfig;
