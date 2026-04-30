import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["jspdf", "jspdf-autotable"],
};

export default nextConfig;
