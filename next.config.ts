import type { NextConfig } from "next";

// Bundle analyzer is a dev-only tool; load it only on demand so production
// servers without devDependencies installed can still start.
function withBundleAnalyzer(config: NextConfig): NextConfig {
  if (process.env.ANALYZE !== "true") return config;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require("@next/bundle-analyzer")({ enabled: true })(config);
  } catch {
    return config;
  }
}

// On shared hosting devDependencies (typescript, eslint, @types/*) may not be
// installed. Build there with SKIP_BUILD_CHECKS=1; CI/local builds still check
// types and lint (run `npm run typecheck` before pushing).
const skipBuildChecks = process.env.SKIP_BUILD_CHECKS === "1";

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: skipBuildChecks },
  eslint: { ignoreDuringBuilds: skipBuildChecks },
  productionBrowserSourceMaps: false,
  outputFileTracingRoot: process.cwd(),
  compress: true,
  images: {
    // cPanel/Passenger hosting cannot reliably run the Next.js image optimizer
    // ("internal image response is empty"), which made images disappear on live pages.
    // All assets in /public/images are already pre-optimized WebP, so serve them directly.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/founder-story",
        destination: "/thomas-everette-jr",
        permanent: true,
      },
      {
        source: "/founder-story/:path*",
        destination: "/thomas-everette-jr",
        permanent: true,
      },
    ];
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-DNS-Prefetch-Control", value: "off" },
      { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
      { key: "Origin-Agent-Cluster", value: "?1" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
      },
      ...(process.env.NODE_ENV === "production"
        ? [{
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          }]
        : []),
    ];
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/(.*)", headers: securityHeaders },
    ];
  },
  experimental: {
    cpus: 1,
    workerThreads: false,
    optimizePackageImports: ["lucide-react", "gsap"],
  },
  poweredByHeader: false,
};

export default withBundleAnalyzer(nextConfig);
