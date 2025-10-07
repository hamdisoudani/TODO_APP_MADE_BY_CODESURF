/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  env: {
    BACKEND_URL: process.env.BACKEND_URL || 'http://backend:3001',
  },
}

module.exports = nextConfig