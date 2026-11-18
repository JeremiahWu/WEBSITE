import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
const nextConfig = (phase) => ({
  output: 'standalone',
  async rewrites() {
    return [
      { source: '/images/logo.png', destination: '/images/laowu-cafe-logo-448.png' },
      { source: '/images/laowu-cafe-logo.png', destination: '/images/laowu-cafe-logo-448.png' },
    ];
  },
  // Keep production builds from overwriting a running dev server's assets.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
});

export default nextConfig;
