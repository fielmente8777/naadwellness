import type { NextConfig } from "next";

// naadwellness.in (www + non-www) → naadwellness.com, 301 permanent.
// Only requests whose Host is the .in domain are affected; .com is untouched.
const IN_HOST = [{ type: "host" as const, value: "(www\\.)?naadwellness\\.in" }];
const COM = "https://naadwellness.com";

// Pages whose address changed on .com (old .in path → new .com path)
const IN_TO_COM_PAGE_MAP: Record<string, string> = {
  "/book-now/": "/booking-form/",
  "/landing-page/": "/offers/",
  "/power-of-morning-rituals/":
    "/the-power-of-morning-rituals-how-the-first-hour-shapes-your-day/",
  "/product/musculoskeletal-pain-and-flexibility-management-program/":
    "/product/musculoskeletal-pain-flexibility-management-program/",
  "/product/pre-pregnancy-post-delivery-wellness-support-program/":
    "/product/pre-pregnancy-post-pregnancy-wellness-support-program/",
  "/product/the-india-experience/":
    "/product/the-india-experience-an-ayurvedic-journey/",
  "/therapy/udwarthana/": "/therapy/udwarthanam/",
  "/best-destination-wedding-venue-near-delhi-2/":
    "/best-destination-wedding-venue-near-delhi/",
  "/detox-after-diwali-smog-5-natural-ways-to-cleanse-your-body-2/":
    "/detox-after-diwali-smog-5-natural-ways-to-cleanse-your-body/",
  "/naad-wellness-a-journey-of-rejuvenation-and-transformation-2/":
    "/naad-wellness-a-journey-of-rejuvenation-and-transformation/",
};

const nextConfig: NextConfig = {
  /* config options here */

  async redirects() {
    return [
      // 1. Pages with a different address on .com
      ...Object.entries(IN_TO_COM_PAGE_MAP).map(([source, dest]) => ({
        source,
        has: IN_HOST,
        destination: `${COM}${dest}`,
        statusCode: 301 as const,
      })),
      // 2. Home page
      { source: "/", has: IN_HOST, destination: `${COM}/`, statusCode: 301 as const },
      // 3. Files (sitemap.xml, robots.txt, images…) → same path, no trailing slash
      {
        source: "/:file((?:[^/]+/)*[^/]+\\.\\w+)",
        has: IN_HOST,
        destination: `${COM}/:file`,
        statusCode: 301 as const,
      },
      
      // 4. Every other page → same path on .com
      {
        source: "/:path+/",
        has: IN_HOST,
        destination: `${COM}/:path+/`,
        statusCode: 301 as const,
      },
    ];
  },

  trailingSlash: true,
  poweredByHeader: false,
  compiler: {
    // strip console.log/info/debug from production bundles (errors & warnings kept)
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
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
