import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a minimal self-contained server at .next/standalone for Docker.
  // See node_modules/next/dist/docs/.../config/.../output.md
  output: "standalone",
  // Pin the file-tracing root to this folder. Without this, Next walks up and
  // picks the monorepo root as the root, nesting the output at
  // .next/standalone/web/server.js. Pinning keeps it at .next/standalone/server.js
  // regardless of where the build runs (local repo vs. web-only Docker context).
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
