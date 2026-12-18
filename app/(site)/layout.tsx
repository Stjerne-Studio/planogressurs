import type { Metadata } from "next"
import { getSiteSettings } from "@stjerne/editor/content"

import { SiteChrome } from "@/components/site-chrome"
import { firm } from "@/lib/content/firm"
import { pageMetadata } from "@/lib/metadata"
import { siteDefaults } from "@/lib/site"

/**
 * The title and description in Google and on shared links, as published in Stjerne Editor. Pages with their own
 * title set it with pageMetadata (lib/metadata.ts), preview included.
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings(siteDefaults)
  const description = settings.seoDescription || siteDefaults.seoDescription
  const title = settings.seoTitle || siteDefaults.seoTitle
  const { openGraph, twitter } = pageMetadata({ title, description, path: "/" })
  return {
    // absolute: the root layout's template must not be added to the site's own title.
    title: { absolute: title, template: `%s · ${firm.name}` },
    description,
    // The front page's preview is the site's own title, without " · Plan og Ressurs AS" after it.
    openGraph: { ...openGraph, title },
    twitter: { ...twitter, title },
  }
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>
}
