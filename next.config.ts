import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@codesandbox/sandpack-react', '@codesandbox/sandpack-client'],
  
  // Add empty turbopack config to silence the warning
  turbopack: {},
  
  // Keep webpack config as fallback
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

export default nextConfig;