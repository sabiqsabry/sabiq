import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One address for the site: www forwards to the bare domain, so search
  // engines don't see two copies of every page.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sabiq.dev" }],
        destination: "https://sabiq.dev/:path*",
        permanent: true,
      },
    ];
  },
  // Safety headers on every response, and a day of browser caching for pictures
  // and the animation engine. Their names don't change when they do, so not longer.
  async headers() {
    const day = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Drive or Ride? asks for location, so this site keeps that one for itself
          { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), geolocation=(self)" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
      ...["assets", "companion", "products", "projects", "vendor"].map((folder) => ({
        source: `/${folder}/:file*`,
        headers: day,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/tools/mermaid-on-steroids",
        destination: "/tools/mermaid-on-steroids/index.html",
      },
      {
        source: "/tools/drive-or-ride",
        destination: "/tools/drive-or-ride/index.html",
      },
    ];
  },
};

export default nextConfig;
