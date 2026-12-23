import path from "node:path";
import { fileURLToPath } from "node:url";

// Pin the file-tracing root to THIS project. Without it, Next may infer a
// workspace root from a parent pnpm-lock.yaml and produce a broken
// standalone build (missing server.js / node_modules).
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  output: "standalone",
  outputFileTracingRoot: __dirname,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  async redirects() {
    return [
      {
        source: "/publications",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/cv",
        permanent: true,
      },
      {
        source: "/academic",
        destination: "/cv",
        permanent: true,
      },
      {
        source: "/research/autonomy-in-the-clinic",
        destination: "/blog/autonomy-in-the-clinic-the-research-frontier-of-agentic-ai",
        permanent: true,
      },
      {
        source: "/work/research-reliable-agentic-se",
        destination: "/blog/reliable-agentic-software-engineering",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Pragma", value: "no-cache" },
          { key: "Expires", value: "0" },
        ],
      },
    ];
  },
};

export default nextConfig;
