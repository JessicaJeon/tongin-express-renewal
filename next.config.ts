import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 네이버 블로그 RSS 썸네일 (lib/content/blog.ts 가 ?type=w2 로 맞춘 주소만 허용)
    remotePatterns: [{ protocol: "https", hostname: "blogthumb.pstatic.net", pathname: "/**", search: "?type=w2" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
