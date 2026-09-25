import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported (smaller than WebP), falling back to WebP.
    formats: ["image/avif", "image/webp"],
    // Keep optimized images cached for 31 days so they aren't re-generated
    // every few hours. Rename a file in /public if you replace its contents.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
