/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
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

export default process.env.NODE_ENV === "development"
  ? async (...args) => (await import("vibegarden/next/config")).withVibegarden(nextConfig)(...args)
  : nextConfig;
