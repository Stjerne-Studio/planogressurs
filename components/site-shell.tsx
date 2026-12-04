"use client"

import { usePathname } from "next/navigation"

import { SiteHeader } from "@/components/site-header"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  // When Vercel refreshes the cached front page (every hour, or after a publish in Stjerne Editor), it renders it
  // as "/index". Without "/index" here, the page went out with a black header and a 64px gap above the hero, and
  // React keeps the server's classes, so after scrolling back up the see-through header sat over a white strip.
  const home = pathname === "/" || pathname === "/index"

  return (
    <>
      <SiteHeader home={home} />
      <main id="innhold" className={home ? undefined : "pt-16"}>
        {children}
      </main>
    </>
  )
}
