import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ['@prisma/client', 'bcryptjs'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  async redirects() {
    return [
      {
        source: '/formacion-sindical/nuestra-historia',
        destination: '/institucional/nuestra-historia',
        permanent: true,
      },
      {
        source: '/formacion-sindical/quienes-somos',
        destination: '/institucional/quienes-somos',
        permanent: true,
      },
      {
        source: '/contacto-2',
        destination: '/contacto',
        permanent: true,
      },
      {
        source: '/category/:slug*',
        destination: '/noticias',
        permanent: true,
      }
    ];
  },
};

export default nextConfig;
