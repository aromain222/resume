import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is. Vercel's optimizer returned HTTP 402 (quota), which left
  // project screenshots and logos broken; the source files are already small.
  images: { unoptimized: true },
};

export default nextConfig;
