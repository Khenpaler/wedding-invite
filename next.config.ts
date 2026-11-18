import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files in out/: host anywhere (Vercel, Netlify, GitHub Pages).
  output: "export",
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
