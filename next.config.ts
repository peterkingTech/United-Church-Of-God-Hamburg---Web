import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy. The site loads no third-party scripts, fonts, frames or trackers
 * (fonts are self-hosted; the map is a link, not an embed, so no consent banner is needed).
 * Next.js injects small inline scripts for hydration, hence 'unsafe-inline' for scripts.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 80],
  },
  async redirects() {
    // Old WordPress addresses → new pages, so existing links and search results keep working.
    return [
      { source: "/", has: [{ type: "query", key: "page_id", value: "54" }], destination: "/about", permanent: true },
      { source: "/", has: [{ type: "query", key: "page_id", value: "39" }], destination: "/visit", permanent: true },
      { source: "/", has: [{ type: "query", key: "page_id", value: "928" }], destination: "/community", permanent: true },
      { source: "/gallery", destination: "/community", permanent: true },
      { source: "/contact", destination: "/visit", permanent: true },
      { source: "/salvation", destination: "/good-news", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
