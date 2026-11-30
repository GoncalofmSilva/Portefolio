import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"
import { parseEnv } from "./src/lib/env.schema"

parseEnv(process.env)

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

const withNextIntl = createNextIntlPlugin()
export default withNextIntl(nextConfig)
