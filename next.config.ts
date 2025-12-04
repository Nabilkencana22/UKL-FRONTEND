// Konfigurasi Next.js untuk gambar dari eksternal
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Izinkan gambar dari Unsplash
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'randomuser.me', // Izinkan gambar dari RandomUser
        pathname: '/api/**',
      },
    ],
  },
};

export default nextConfig;