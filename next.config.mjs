// @ts-check

/** @type {import("next").NextConfig} */
const nextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, noimageindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
