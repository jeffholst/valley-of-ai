import { readFileSync } from 'fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'));

const commitSha = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7);
const deployVersion = commitSha ? `${pkg.version}+${commitSha}` : pkg.version;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_APP_VERSION: pkg.version,
    NEXT_PUBLIC_DEPLOY_VERSION: deployVersion,
  },
  // Delivery Dash was called Sleigh Dash until January 2027
  async redirects() {
    return ['/apps', '/showcase'].map((base) => ({
      source: `${base}/2026/12/23/sleigh-dash/:path*`,
      destination: `${base}/2026/12/23/delivery-dash/:path*`,
      permanent: true,
    }));
  },
  serverExternalPackages: ['bad-words', 'badwords-list'],
};

export default nextConfig;
