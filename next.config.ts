import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Next.js 16: local images with a query string must match a localPatterns entry.
    localPatterns: [{ pathname: '/img/**', search: '?v=2' }],
    // images.domains is deprecated; remotePatterns is stricter about protocol and host.
    remotePatterns: [{ protocol: 'https', hostname: 'images.example-cdn.com' }],
  },
};

export default nextConfig;
