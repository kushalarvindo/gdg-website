import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const basePath = isGithubActions ? "/gdg-website" : "";

const nextConfig: NextConfig = {
  // When building for GitHub Pages static export:
  output: isGithubActions ? "export" : undefined,
  basePath: isGithubActions ? basePath : undefined,
  assetPrefix: isGithubActions ? basePath : undefined,
  trailingSlash: isGithubActions ? true : false,

  // Never ship readable source maps to production browsers
  productionBrowserSourceMaps: false,
  // Hide X-Powered-By: Next.js fingerprinting header
  poweredByHeader: false,
  // Strip non-error console logs in production builds
  compiler: {
    removeConsole: {
      exclude: ["error"],
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  ...(isGithubActions
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }),
};

export default nextConfig;
