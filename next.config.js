/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.gamebrott.com',
      },
      {
        protocol: 'https',
        hostname: '**.jagatplay.com',
      },
      {
        protocol: 'https',
        hostname: '**.kotaku.com',
      },
      {
        protocol: 'https',
        hostname: '**.kinja-img.com',
      },
      {
        protocol: 'https',
        hostname: '**.wordpress.com',
      },
      {
        protocol: 'https',
        hostname: '**.wp.com',
      },
    ],
  },
}

module.exports = nextConfig
