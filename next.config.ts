import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
    // Allow unoptimized fallback for missing local images in dev
    unoptimized: process.env.NODE_ENV === 'development',
  },
}

export default nextConfig
