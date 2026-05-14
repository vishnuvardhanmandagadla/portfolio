import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin Turbopack's workspace root to this folder so it doesn't
  // walk up to a stray package-lock.json in C:\Users\vishn\.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
