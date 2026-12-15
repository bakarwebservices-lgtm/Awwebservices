/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // AW Web Services is now Automazio: every old awweb.online URL forwards permanently to the same path on automazio.com.
  // Basic security headers (audit 10 Dec 2026). No CSP yet: inline JSON-LD and gtag would need nonces.
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }, {
      // Pictures keep their file name, so a visitor can see an old copy for about a week after one is replaced.
      source: '/images/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
    }];
  },
  async redirects() {
    return [
      // ZN Enterprises renamed itself ZN Interiors (Dec 2026).
      { source: '/work/zn-enterprises', destination: '/work/zn-interiors', permanent: true },
      ...['awweb.online', 'www.awweb.online'].map((host) => ({
        source: '/:path*',
        has: [{ type: 'host', value: host }],
        destination: 'https://automazio.com/:path*',
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
