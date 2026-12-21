import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // hosts next/image may load photos from: imgbb for uploaded photos, Google for people who joined with Google
  images: {
    remotePatterns: [
      new URL("https://i.ibb.co/**"),
      new URL("https://lh3.googleusercontent.com/**"),
    ],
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
