import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "d2ll36l2xcy5hc.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "prasangapokharel.com.np",
      },
      {
        protocol: "https",
        hostname: "www.prasangapokharel.com.np",
      },
      {
        protocol: "https",
        hostname: "cdn.icpay.cloud",
      },
    ],
  },
  experimental: {
    agentUpgrade: "security",
  },
  async rewrites() {
    return [
      {
        source: "/blog/:slug.md",
        destination: "/api/blog/markdown?slug=:slug",
      },
    ]
  },
}

export default nextConfig
