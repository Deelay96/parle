import type { NextConfig } from "next";
const PAGES = process.env.NEXT_PUBLIC_STATIC === "1";
const config: NextConfig = PAGES ? { output: "export", basePath: process.env.NEXT_PUBLIC_BASE, devIndicators: false } : { devIndicators: false, poweredByHeader: false, async headers() { return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] }, { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "same-origin" }, { key: "X-Frame-Options", value: "DENY" }, { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" }] }]; } };
export default config;
