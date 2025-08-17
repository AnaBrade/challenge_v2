import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rickandmortyapi.com',
        pathname: '/api/character/avatar/**',
      },
    ],
  },
  experimental: {
    // Reducing bundle size
    optimizePackageImports: ["@chakra-ui/react"],
  }
};

export default nextConfig;
