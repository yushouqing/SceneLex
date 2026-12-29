import type { NextConfig } from 'next';

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // trailingSlash ensures GitHub Pages serves `<route>/index.html` cleanly on direct refresh
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
