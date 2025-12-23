import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  turbopack: {}, 

  // Fix for Windows symlink issue with Prisma Client
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Disable symlinks to avoid Windows permission issues
      config.resolve.symlinks = false;
    }
    return config;
  },
};

export default nextConfig;


