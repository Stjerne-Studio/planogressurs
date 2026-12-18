import { llmsText } from "@/lib/llms"

/**
 * /llms.txt: the firm in plain text for language models (llmstxt.org), written in lib/llms.ts. Publishing /faq in
 * Stjerne Editor drops the cached copy (the page's tag), and it refreshes hourly anyway.
 */
export const dynamic = "force-static"
export const revalidate = 3600

export async function GET() {
  return new Response(await llmsText(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  })
}
