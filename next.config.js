/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['www.elevique.in'],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', 'www.elevique.in']
    }
  }
};

module.exports = nextConfig;
