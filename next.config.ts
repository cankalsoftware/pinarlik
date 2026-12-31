import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";
const rawAdSenseId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID?.trim() ?? "";
const hasAdSense = /^(?:ca-)?pub-\d{8,}$/.test(rawAdSenseId);

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com${hasAdSense ? " https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://*.adtrafficquality.google" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  `img-src 'self' data: blob: https://*.instagram.com https://*.cdninstagram.com https://*.fbcdn.net https://instagram.com https://www.google-analytics.com https://www.googletagmanager.com${hasAdSense ? " https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google" : ""}`,
  `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com${hasAdSense ? " https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://*.adtrafficquality.google" : ""}`,
  `frame-src 'self' https://www.google.com https://maps.google.com${hasAdSense ? " https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google" : ""}`,
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const PRIVATE_NOINDEX_HEADERS = [
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" },
  { key: "Cache-Control", value: "private, no-store, max-age=0" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    dangerouslyAllowSVG: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.instagram.com",
      },
      {
        protocol: "https",
        hostname: "**.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
      },
      {
        protocol: "https",
        hostname: "instagram.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/admin/:path*",
        headers: PRIVATE_NOINDEX_HEADERS,
      },
      {
        source: "/api/admin/:path*",
        headers: PRIVATE_NOINDEX_HEADERS,
      },
      {
        source: "/api/analytics/:path*",
        headers: PRIVATE_NOINDEX_HEADERS,
      },
    ];
  },
};

export default nextConfig;
