import type { Metadata } from "next"

import { firm } from "@/lib/content/firm"

type Image = { url: string; width: number; height: number; alt: string }

/** The share picture for pages without their own. */
export const defaultShareImage: Image = {
  url: "/media/hero-gluggelokka.jpg",
  width: 2904,
  height: 1440,
  alt: "Gatemiljø med småhus og gangveier i Henrik Ibsens Gate, Kongsberg",
}

/**
 * A page's title, description and canonical address, and the same for link previews (Open Graph for Facebook,
 * LinkedIn and Messenger, the Twitter card for X and Slack). Without it every page shared the front page's title and
 * description, because a page's own title doesn't reach og:title. The preview title is the tab title,
 * "Kontakt · Plan og Ressurs AS", so the root layout's template and the preview say the same.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image = defaultShareImage,
}: {
  title: string
  description: string
  path: string
  type?: "website" | "article"
  image?: Image
}): Metadata {
  const shareTitle = `${title} · ${firm.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "nb_NO",
      siteName: firm.name,
      title: shareTitle,
      description,
      url: `${firm.url}${path === "/" ? "" : path}`,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  }
}
