/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // www.origin-nature.com
      {
        source: "/",
        destination: "/en",
        permanent: true,
        has: [{ type: "host", value: "www.origin-nature.com" }],
      },
      {
        source: "/:path((?!en|_next|api|auth|account).*)",
        destination: "/en",
        permanent: true,
        has: [{ type: "host", value: "www.origin-nature.com" }],
      },
      // www.origine-nature.com
      {
        source: "/",
        destination: "/fr",
        permanent: true,
        has: [{ type: "host", value: "www.origine-nature.com" }],
      },
      {
        source: "/:path((?!fr|_next|api|auth|account).*)",
        destination: "/fr",
        permanent: true,
        has: [{ type: "host", value: "www.origine-nature.com" }],
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/auth/:path*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      {
        source: "/account",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
    ];
  },
};

export default nextConfig;
