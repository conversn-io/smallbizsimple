import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vpysqshhafthuxvokwqj.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Old nav targets that never had pages — keep inbound links working.
  async redirects() {
    return [
      { source: '/guides', destination: '/articles', permanent: false },
      { source: '/calculators', destination: '/quiz/business-valuation', permanent: false },
    ];
  },
  // Exclude Supabase Edge Functions from Next.js build
  turbopack: {},
  webpack: (config: Record<string, unknown>) => {
    config.watchOptions = {
      ...(config.watchOptions as Record<string, unknown>),
      ignored: ['**/supabase/functions/**'],
    };
    return config;
  },
};

export default nextConfig;

