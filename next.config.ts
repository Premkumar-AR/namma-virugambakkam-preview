import type { NextConfig } from "next"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""
if (basePath && (!/^\/[A-Za-z0-9._~/-]+$/.test(basePath) || basePath.endsWith("/") || basePath.split("/").includes(".."))) {
  throw new Error("NEXT_PUBLIC_BASE_PATH must be empty or a pathname such as /repository-name")
}
const exporting = process.env.STATIC_EXPORT === "true"

const nextConfig: NextConfig = {
  basePath,
  distDir: exporting ? ".next-export" : ".next",
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  ...(exporting ? { output: "export", trailingSlash: true } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    ...(exporting ? { unoptimized: true } : {}),
  },
}

export default nextConfig
