// Base path: '/etabeeb' while Caddy serves the site there; set NEXT_PUBLIC_BASE_PATH='' once
// Caddy serves it at the domain root (see deployment/Caddyfile.etabeeb).
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
const isDev = process.env.NODE_ENV !== 'production'

const csp = [
  "default-src 'self'",
  // Next injects small inline bootstrap scripts; no eval outside dev.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(basePath ? { basePath } : {}),
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { globalNotFound: true },

  async headers() {
    const securityHeaders = [
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      { key: 'Content-Security-Policy', value: csp },
    ]
    return [
      // With a basePath, no basePath-relative pattern matches the bare base path ('/etabeeb').
      basePath
        ? { source: basePath, basePath: false, headers: securityHeaders }
        : { source: '/', headers: securityHeaders },
      { source: '/:path+', headers: securityHeaders },
      {
        source: '/landing/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
      {
        source: '/api/(.*)',
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      },
    ]
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 828, 1080],
    imageSizes: [56, 64, 128, 256, 320],
  },
}

export default nextConfig
