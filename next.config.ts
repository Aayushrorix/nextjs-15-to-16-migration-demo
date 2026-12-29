import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  publicRuntimeConfig: {
    appName: 'Projects Dashboard',
  },
  images: {
    domains: ['images.example-cdn.com'],
  },
  webpack: (config) => {
    // Keep a small alias for legacy imports.
    config.resolve.alias['@legacy'] = false;
    return config;
  },
};

export default nextConfig;
