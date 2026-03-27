import withBundleAnalyzer from '@next/bundle-analyzer';

import type { NextConfig } from 'next';

export const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'utfs.io',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: '/relay-KeAw/static/:path*',
        destination: 'https://us-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/relay-KeAw/:path*',
        destination: 'https://us.i.posthog.com/:path*',
      },
      {
        source: '/relay-KeAw/decide',
        destination: 'https://us.i.posthog.com/decide',
      },
      {
        source: '/relay-KeAw/flags',
        destination: 'https://us.i.posthog.com/flags',
      },
    ];
  },

  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,

  reactCompiler: true,

  cacheComponents: true,

  turbopack: {},
};

export const withAnalyzer = (sourceConfig: NextConfig): NextConfig =>
  withBundleAnalyzer()(sourceConfig);
