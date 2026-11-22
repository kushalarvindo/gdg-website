import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_PAGES === "true";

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

const nextConfig: NextConfig = {
  // Static export when building for GitHub Pages (GITHUB_PAGES=true)
  ...(isGhPages
    ? {
        output: "export",
        basePath: "/gdg-website",
        trailingSlash: true,
      }
    : {}),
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
    unoptimized: isGhPages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  ...(!isGhPages
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
