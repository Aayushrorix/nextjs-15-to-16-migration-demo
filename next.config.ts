import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  publicRuntimeConfig: {
    appName: 'Projects Dashboard',
  },
  images: {
    domains: ['images.example-cdn.com'],
  },
};

export default nextConfig;
