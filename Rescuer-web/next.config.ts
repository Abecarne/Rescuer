import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@rescuer/types', '@rescuer/schemas', '@rescuer/api', '@rescuer/utils'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
};

export default nextConfig;
