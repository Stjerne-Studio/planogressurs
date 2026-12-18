import { llmsText } from "@/lib/llms"
import { pageMarkdown } from "@/lib/markdown"
import { allPaths, legalPaths } from "@/lib/pages"

/**
 * /llms-full.txt: /llms.txt followed by every page as Markdown, for assistants that read the whole site at once.
 * The legal pages are left out. Read from the rendered pages and kept an hour on Vercel's CDN.
 */
export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const origin = new URL(request.url).origin
  const paths = allPaths().filter((path) => !legalPaths.includes(path))
  const pages: Awaited<ReturnType<typeof pageMarkdown>>[] = []
  // Six at a time: 50 pages at once would make the site render all of them in the same moment.
  for (let index = 0; index < paths.length; index += 6) {
    pages.push(...(await Promise.all(paths.slice(index, index + 6).map((path) => pageMarkdown(origin, path)))))
  }
  const read = pages.flatMap((page) => (page.ok ? [page.markdown] : []))
  const body = [await llmsText(), "", "# Alle sidene", "", ...read].join("\n")
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      // A page that failed is left out; don't keep that copy as long.
      "cache-control": `public, max-age=0, s-maxage=${read.length === paths.length ? 3600 : 60}, stale-while-revalidate=86400`,
    },
  })
}
