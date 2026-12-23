import type { NextConfig } from "next";

// GitHub Pages serves project sites from /<repo>. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH; locally and on a custom domain it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  // Needed for a styled 404.html with two root layouts (no single layout to compose from).
  experimental: { globalNotFound: true },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },
};

export default nextConfig;
