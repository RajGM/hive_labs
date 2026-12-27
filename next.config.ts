import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 80],
    // Phone widths up to large desktop screens. Small sizes cover the hexagon portraits and logos.
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 2048],
    imageSizes: [64, 96, 128, 200, 256, 320],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      { source: '/documents/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
  async redirects() {
    // Addresses from the first static version, and the PDF link used on the current site.
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(research|people|join).html', destination: '/:page', permanent: true },
      { source: '/Research%20Agenda%20%5BJuly%202026%5D.pdf', destination: '/documents/hive-research-agenda-2026.pdf', permanent: true },
    ];
  },
};

export default config;
