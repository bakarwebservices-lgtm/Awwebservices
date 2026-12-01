/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // AW Web Services is now Automazio: every old awweb.online URL forwards permanently to the same path on automazio.com.
  async redirects() {
    return ['awweb.online', 'www.awweb.online'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://automazio.com/:path*',
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
