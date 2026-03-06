/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],   // ← add this
    imageSizes: [16, 32, 64, 128, 256],          // ← add this
    minimumCacheTTL: 31536000,                   // ← cache images 1 year
  },

  // next.config.js - replace your headers section
async headers() {
  return [
    // Cache static assets long-term
    {
      source: "/_next/static/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    // Cache images
    {
      source: "/(.*)\\.(png|jpg|jpeg|webp|avif|svg|ico|woff|woff2)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    // HTML pages should NOT be cached long-term
    {
      source: "/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=0, must-revalidate",
        },
      ],
    },
  ];
},
};

export default nextConfig;