import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/fitforge-ai',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
