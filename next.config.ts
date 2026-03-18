import type { NextConfig } from "next";
import dotenv from "dotenv";
import path from "path";

// Load .env file explicitly (helps when .env is not auto-loaded)
dotenv.config({ path: path.resolve(process.cwd(), ".env") });
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  env: {
    DATABASE_URL: process.env.DATABASE_URL || "file:./db/custom.db",
  },
};

export default nextConfig;
