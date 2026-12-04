import { getSiteSettings } from "@stjerne/editor/content"
import { SiteProvider } from "@stjerne/editor/site-context"

import { CookieNotice } from "@/components/cookie-notice"
import { SiteAnalytics } from "@/components/site-analytics"
import { SiteFooter } from "@/components/site-footer"
import { SiteShell } from "@/components/site-shell"
import { StructuredData } from "@/components/structured-data"
import { siteDefaults } from "@/lib/site"

/**
 * What every public page has around it: the site settings and Bedriftsinfo as published on the front page in
 * Stjerne Editor (lib/site.ts until something is published), the firm's data for Google, the header, footer,
 * cookie notice and analytics. Used by app/(site)/layout.tsx and app/not-found.tsx; Stjerne Editor
 * (app/stjerne-editor) sits outside it and gets the whole window. Publishing the front page refreshes it, because
 * the settings share its cache tag.
 */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings(siteDefaults)
  return (
    <SiteProvider settings={settings}>
      <StructuredData settings={settings} />
      <a
        href="#innhold"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-background focus:px-3 focus:py-2"
      >
        Hopp til innhold
      </a>
      <SiteShell>{children}</SiteShell>
      <SiteFooter />
      <CookieNotice />
      <SiteAnalytics />
    </SiteProvider>
  )
}
