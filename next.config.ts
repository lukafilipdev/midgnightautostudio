import type { NextConfig } from "next";

const ONE_YEAR = 60 * 60 * 24 * 365;

const nextConfig: NextConfig = {
  // gzip/brotli server response compression (default true, explicit for clarity).
  compress: true,

  // Strip the `x-powered-by: Next.js` header — one less byte per response and
  // one less fingerprint for scanners.
  poweredByHeader: false,

  // React strict double-invokes effects in dev only (no prod cost); catches
  // perf-relevant bugs like subscriptions that never clean up.
  reactStrictMode: true,

  // Image optimizer config. Currently the app renders with plain <img>, so this
  // only takes effect when/if a component is migrated to `next/image` — but
  // having it set means a migration is a one-line change per component.
  images: {
    // AVIF first (≈20% smaller than WebP at visually identical quality),
    // WebP fallback for browsers that don't support AVIF.
    formats: ["image/avif", "image/webp"],

    // Allowed quality values (required allow-list since Next 16). 75 is the
    // default; 90 is used only for the full-bleed hero photo.
    qualities: [75, 90],

    // Cache optimized variants at the edge/filesystem for a year. Source file
    // changes still invalidate because the optimizer hashes the URL + query.
    minimumCacheTTL: ONE_YEAR,

    // Only the widths we actually render at — smaller manifest, faster build,
    // smaller client srcset strings.
    deviceSizes: [640, 828, 1080, 1200, 1600, 1920, 2400],
    imageSizes: [64, 96, 128, 200, 256, 384],

    // No remote hosts: every rendered image is served from /public. Keeping
    // this list empty stops the optimizer being used as an open image proxy.
    // (The unused legacy sections that point at Unsplash use plain <img>.)
    remotePatterns: [],
  },

  // Long-cache any hand-placed fonts under /public. Next.js already sets
  // `Cache-Control: public, max-age=31536000, immutable` on /_next/static/**
  // (fingerprinted chunks + next/font output) in production, so we don't
  // override that route here.
  async headers() {
    return [
      {
        // Baseline security headers. No Content-Security-Policy on purpose:
        // the site loads EmailJS, YouTube, Google Analytics (opt-in) and the
        // Soro blog embed, and a strict CSP would need careful per-source
        // allow-listing to avoid breaking them.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
      {
        source: "/:path*.(woff|woff2|ttf|otf)",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${ONE_YEAR}, immutable`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
