import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@taskly/ui',
    '@taskly/backend',
    '@taskly/utils',
    '@taskly/validators',
  ],
};

export default nextConfig;
