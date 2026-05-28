import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enables static export compatibility if needed for Vercel Edge
  // output: 'export', // Uncomment only if deploying as static export

  // Strict mode for better React error catching in development
  reactStrictMode: true,

  // Performance: compress responses
  compress: true,

  // Allow future service-area image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Add CDN patterns here when images are added
    ],
  },
};

export default nextConfig;
