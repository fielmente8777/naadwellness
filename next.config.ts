import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */


  
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.facebook.com",
        port: "",
        pathname: "/tr/**",
      },
    ],
  },
};

export default nextConfig;
