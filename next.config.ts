import type { NextConfig } from "next"

/**
 * Stjerne Editor (app/stjerne-editor) may only be framed by Stjerne Portalen, and is never indexed. See the README
 * in node_modules/@stjerne/editor. Varmekart in the portal frames the public pages with ?stjerne-varmekart, so those
 * may be framed by the portal too (components/site-analytics.tsx).
 */
const portal = process.env.NEXT_PUBLIC_STJERNE_PORTAL_ORIGIN || "https://portalen.stjernestudio.no"
const editorAncestors = [...new Set([portal, ...(process.env.NODE_ENV === "production" ? [] : ["http://localhost:3001"])])].join(" ")

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    // 80 for the big photos, 100 only for drawings and the full-screen gallery.
    qualities: [75, 80, 100],
    // Pictures uploaded in Stjerne Editor (Vercel Blob). Other https addresses are shown unoptimised (lib/media.ts).
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/**" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // CSP without script-src on purpose: it blocks framing, plugins, <base> hijacks and off-site form posts without
        // a per-embed allowlist to keep up. Not on the two places the portal frames (below), which set their own.
        source: "/((?!stjerne-editor).*)",
        missing: [{ type: "query", key: "stjerne-varmekart" }],
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; form-action 'self'; object-src 'none'; base-uri 'self'; upgrade-insecure-requests",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/:path*",
        has: [{ type: "query", key: "stjerne-varmekart" }],
        headers: [
          { key: "Content-Security-Policy", value: `frame-ancestors ${editorAncestors}` },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/stjerne-editor",
        headers: [
          { key: "Content-Security-Policy", value: `frame-ancestors ${editorAncestors}` },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: "/about", destination: "/kontakt", permanent: true },
      { source: "/copy-of-kontakt", destination: "/om", permanent: true },
      { source: "/om-oss", destination: "/om", permanent: true },
      { source: "/publications", destination: "/tjenester", permanent: true },
      { source: "/inquiry-services-page", destination: "/tjenester", permanent: true },
      { source: "/s-projects-side-by-side", destination: "/prosjekter", permanent: true },
      { source: "/projects-6", destination: "/prosjekter?kategori=offentlig-uterom", permanent: true },
      { source: "/projects-6-1", destination: "/prosjekter?kategori=boliger", permanent: true },
      { source: "/projects-6-2", destination: "/prosjekter?kategori=fritidsboliger", permanent: true },
      { source: "/projects-6-3", destination: "/prosjekter?kategori=naering", permanent: true },
      { source: "/projects-6-4", destination: "/prosjekter?kategori=kombinerte", permanent: true },
      { source: "/eiendomsutvikling", destination: "/fagartikler#eiendomsutvikling", permanent: true },
      { source: "/landskapsarkitektur", destination: "/fagartikler#landskapsarkitektur", permanent: true },
      { source: "/arealplanlegging", destination: "/fagartikler#arealplanlegging", permanent: true },
      { source: "/projects-6-5", destination: "/prosjekter?kategori=hagedesign", permanent: true },
    ]
  },
}

export default nextConfig
