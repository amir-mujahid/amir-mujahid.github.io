import type { NextConfig } from 'next';
import path from 'path';

const isProd = process.env.NODE_ENV === 'production';
const repoName = 'amir-mujahid.github.io';
const isUserSite = repoName.endsWith('.github.io');

const nextConfig: NextConfig = {
  output: 'export',
  outputFileTracingRoot: path.join(__dirname, './'),
  basePath: isProd && !isUserSite ? `/${repoName}` : '',
  assetPrefix: isProd && !isUserSite ? `/${repoName}/` : '',
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  trailingSlash: true,
};

export default nextConfig;
