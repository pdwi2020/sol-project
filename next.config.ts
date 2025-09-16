import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This line is CRITICAL. It tells Next.js to build a static site
  // and put it in the 'out' directory.
  output: "export",
  
  // This is a recommended setting for static exports
  trailingSlash: true,
};

export default nextConfig;
