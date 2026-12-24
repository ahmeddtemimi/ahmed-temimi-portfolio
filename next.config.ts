import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site — deploys cleanly on Vercel or any static host.
  output: "export",
};

export default nextConfig;
