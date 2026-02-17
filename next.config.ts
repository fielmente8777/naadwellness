import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  trailingSlash: true,

  
  images:{
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'naadwellness.com',
        port: '',
        pathname: '/**',
      },
    ]
  }
};

export default nextConfig;
