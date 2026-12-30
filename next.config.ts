import type { NextConfig } from 'next';

// GitHub Pages serves this project at https://jadeinstone.github.io/shijia-xiaoyuan/
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: '/shijia-xiaoyuan',
};

export default nextConfig;
