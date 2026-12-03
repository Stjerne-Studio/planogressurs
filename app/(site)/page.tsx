import type { Metadata } from "next"
import { Render, type Data } from "@puckeditor/core"
import { getStjernePage } from "@stjerne/editor/content"

import { config, frontPageSeed } from "@/stjerne.config"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Published changes arrive through the portal's webhook at once; this is the fallback refresh.
export const revalidate = 3600

/**
 * The front page as published in Stjerne Editor. Until something is published, or if the portal can't be reached,
 * it shows today's content (frontPageSeed in stjerne.config.tsx), drawn by the same blocks.
 */
export default async function HomePage() {
  const data = (await getStjernePage("/")) ?? frontPageSeed()
  return <Render config={config} data={data as Data} />
}
