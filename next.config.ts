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
