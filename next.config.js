/** @type {import('next').NextConfig} */

// Content Security Policy for the hosted site (Vercel). Lists only the places the app loads from:
// Supabase, Google Fonts, and Google sign-in / Calendar. Local runs skip it.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://accounts.google.com https://apis.google.com https://vercel.live",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://accounts.google.com https://www.googleapis.com https://oauth2.googleapis.com https://vercel.live",
  "frame-src 'self' https://accounts.google.com https://vercel.live",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://accounts.google.com",
  "frame-ancestors 'none'",
].join('; ');
const nextConfig = {
  reactStrictMode: true,
  // Next 14's built-in lint step doesn't understand ESLint 9 flat config
  eslint: { ignoreDuringBuilds: true },
  // Allow dev asset requests when using a cloudflared public URL.
  allowedDevOrigins: [
    'http://localhost:3000',
    'https://*.trycloudflare.com',
  ],
  // Basic security headers on every page
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), geolocation=()' },
        ...(process.env.VERCEL ? [{ key: 'Content-Security-Policy', value: csp }] : []),
      ],
    }];
  },
};

module.exports = nextConfig;
