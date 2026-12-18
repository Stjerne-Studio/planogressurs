import type { Metadata } from "next"
import { Render, type Data } from "@puckeditor/core"
import { getStjernePage } from "@stjerne/editor/content"

import { faqConfig, faqPageSeed } from "@/stjerne.config"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Ofte stilte spørsmål",
  description:
    "Svar på vanlige spørsmål om reguleringsplan, planprosess, landskapsarkitektur, eiendomsutvikling og bruk av KI i planarbeid.",
  path: "/faq",
})

// Published changes arrive through the portal's webhook at once; this is the fallback refresh.
export const revalidate = 3600

/** Ofte stilte spørsmål as published in Stjerne Editor; today's questions until then (faqPageSeed). */
export default async function FaqPage() {
  const data = (await getStjernePage("/faq")) ?? faqPageSeed()
  return <Render config={faqConfig} data={data as Data} />
}
