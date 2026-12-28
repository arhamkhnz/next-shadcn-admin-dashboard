/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  turbopack: {
    rules: {
      // Bundle social image assets so Cloudflare Workers can render cards without filesystem access.
      "*.ttf": { condition: { query: "?social" }, type: "bytes" },
      "*.svg": { condition: { query: "?social" }, type: "text" },
    },
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  async redirects() {
    return [
      {
        source: "/dashboard",
        destination: "/dashboard/default",
        permanent: true,
      },
      {
        source: "/login",
        destination: "/auth/v1/login",
        permanent: true,
      },
      {
        source: "/register",
        destination: "/auth/v1/register",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
