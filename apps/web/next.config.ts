import type { NextConfig } from "next";

/**
 * GitHub Pages project sites live at https://<user>.github.io/<repo>/
 * Set BASE_PATH=/<repo> in CI. Leave empty for local/dev or custom domains at root.
 */
const basePath = process.env.BASE_PATH?.replace(/\/$/, "") || "";

// Expose to client so raw asset URLs (video, etc.) can include the GH Pages prefix.
if (basePath) {
  process.env.NEXT_PUBLIC_BASE_PATH = basePath;
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
};

export default nextConfig;
