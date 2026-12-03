import type { Metadata } from "next"
import { getSiteSettings } from "@stjerne/editor/content"

import { SiteChrome } from "@/components/site-chrome"
import { firm } from "@/lib/content/firm"
import { siteDefaults } from "@/lib/site"

/**
 * The title and description in Google and on shared links, as published in Stjerne Editor. Pages with their own
 * title keep it ("Kontakt · Plan og Ressurs AS"), and pages with their own share image keep theirs.
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings(siteDefaults)
  const description = settings.seoDescription || undefined
  return {
    // absolute: the root layout's template must not be added to the site's own title.
    title: { absolute: settings.seoTitle, template: `%s · ${firm.name}` },
    description,
    openGraph: {
      type: "website",
      locale: "nb_NO",
      siteName: firm.name,
      title: settings.seoTitle,
      description,
      images: [
        {
          url: "/media/hero-gluggelokka.jpg",
          width: 2904,
          height: 1440,
          alt: "Gatemiljø med småhus og gangveier i Henrik Ibsens Gate, Kongsberg",
        },
      ],
    },
  }
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>
}
