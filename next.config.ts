import type { NextConfig } from 'next'

// ── GITHUB PAGES CONFIG ───────────────────────────────────────────────────────
// repo name = jorabek-agency → site at https://ArPicasso.github.io/jorabek-agency/
// Change REPO_NAME if you rename the repo
const REPO_NAME = 'jorabek-agency'
const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: isProd ? `/${REPO_NAME}` : '',
  assetPrefix: isProd ? `/${REPO_NAME}/` : '',
  images: {
    unoptimized: true,   // required for static export
  },
  trailingSlash: true,
}

export default nextConfig
