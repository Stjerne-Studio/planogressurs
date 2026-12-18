import { normalizePath, pageMarkdown } from '@/lib/markdown'

/**
 * A page as Markdown. Requests with Accept: text/markdown are rewritten here (next.config.ts), so an agent asking
 * for /prosjekter gets this instead of the HTML. Read from the rendered page each time and kept an hour on
 * Vercel's CDN. Kept out of search: the HTML page is the one to index.
 */
export const dynamic = 'force-dynamic'

export async function GET(request: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  const result = await pageMarkdown(new URL(request.url).origin, normalizePath(path.join('/')))
  const headers = { 'content-type': 'text/markdown; charset=utf-8', vary: 'Accept', 'x-robots-tag': 'noindex' }
  if (!result.ok) {
    return new Response(result.status === 404 ? '# Fant ikke siden\n' : '# Siden kunne ikke leses nå\n', { status: result.status, headers })
  }
  return new Response(result.markdown, {
    headers: { ...headers, 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
