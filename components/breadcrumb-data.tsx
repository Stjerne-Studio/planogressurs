"use client"

import { usePathname } from "next/navigation"

/**
 * BreadcrumbList for Google and AI answers on every page but the front page: Forside › Prosjekter › the project.
 * Rendered on the server like the rest of the page; the path comes from usePathname because the trail is drawn once,
 * in components/structured-data.tsx, for all pages. A path without a name (a 404) gets no trail.
 */
export function BreadcrumbData({ labels, home }: { labels: Record<string, string>; home: string }) {
  const pathname = usePathname()?.replace(/\/$/, "") || "/"
  if (pathname === "/" || pathname === "/index" || !labels[pathname]) return null
  const parts = pathname.split("/").filter(Boolean)
  const trail = parts
    .map((_, index) => `/${parts.slice(0, index + 1).join("/")}`)
    .filter((path) => labels[path])
    .map((path) => ({ name: labels[path], url: `${home}${path}` }))
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Forside", url: home }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
}
