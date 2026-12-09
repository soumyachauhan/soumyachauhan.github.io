import type { NextConfig } from 'next';

// Empty for a user site (soumyachauhan.github.io). For a project repo set
// NEXT_PUBLIC_BASE_PATH=/repo-name at build time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
