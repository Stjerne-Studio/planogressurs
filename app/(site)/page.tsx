import type { Metadata } from "next"
import { Render, type Data } from "@puckeditor/core"
import { getStjernePage } from "@stjerne/editor/content"

import { faqFromPage, featuredFaqs } from "@/lib/content/faq"
import { config, frontPageSeed, type FrontPageMetadata } from "@/stjerne.config"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Published changes arrive through the portal's webhook at once; this is the fallback refresh.
export const revalidate = 3600

/**
 * The front page as published in Stjerne Editor. Until something is published, or if the portal can't be reached,
 * it shows today's content (frontPageSeed in stjerne.config.tsx), drawn by the same blocks. The questions in
 * Spørsmål og svar are the ones marked for the front page on /faq; publishing /faq refreshes this page too, since
 * it reads /faq under that page's tag.
 */
export default async function HomePage() {
  const [page, faq] = await Promise.all([getStjernePage("/"), getStjernePage("/faq")])
  const metadata: FrontPageMetadata = { featuredFaqs: featuredFaqs(faqFromPage(faq)) }
  return <Render config={config} data={(page ?? frontPageSeed()) as Data} metadata={metadata} />
}
