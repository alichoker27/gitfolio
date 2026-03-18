import type { NextConfig } from "next";

/**
 * Next.js 15 configuration
 * - Turbopack enabled by default in dev
 * - Images: allow GitHub avatars (used in user profile)
 * - Strict mode enabled for better error catching in development
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        // GitHub avatar images for authenticated users
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },

  // Silence known Auth.js peer dependency warnings during build
  typescript: {
    ignoreBuildErrors: false,
  },

  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
