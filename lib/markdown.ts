import { firm } from '@/lib/content/firm'
import { allPaths } from '@/lib/pages'

const siteUrl = firm.url

/**
 * The site as Markdown, for AI assistants and agents: a page asked for with Accept: text/markdown gets this instead
 * of HTML (next.config.ts rewrites it to app/markdown), and /llms-full.txt has every page. Built from the page the
 * site itself renders, so text the customer edits in Stjerne Editor is always the same in both.
 */

/** Pages an agent may ask for as Markdown: the ones in the sitemap. */
export const markdownPaths: string[] = allPaths()

export function isMarkdownPath(path: string): boolean {
  return markdownPaths.includes(path)
}

/** /tjenester/riving/ → /tjenester/riving, '' → /. */
export function normalizePath(path: string): string {
  const trimmed = `/${path}`.replace(/\/+/g, '/').replace(/\/$/, '')
  return trimmed || '/'
}

export type PageMarkdown = { ok: true; markdown: string } | { ok: false; status: number }

/**
 * Renders one page of the site as Markdown. `origin` is where the site answers (the request's own origin), so a
 * preview or local build reads itself, while links in the text point at www.planogressurs.no.
 */
export async function pageMarkdown(origin: string, path: string): Promise<PageMarkdown> {
  if (!isMarkdownPath(path)) return { ok: false, status: 404 }
  let response: Response
  try {
    response = await fetch(`${origin}${path}`, { headers: { accept: 'text/html' }, cache: 'no-store', redirect: 'follow' })
  } catch {
    return { ok: false, status: 502 }
  }
  if (!response.ok) return { ok: false, status: response.status === 404 ? 404 : 502 }
  return { ok: true, markdown: htmlToMarkdown(await response.text(), path) }
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', laquo: '«', raquo: '»' }

function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] === '#') {
      const value = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(value) ? String.fromCodePoint(value) : whole
    }
    return ENTITIES[code.toLowerCase()] ?? whole
  })
}

const attr = (tag: string, name: string) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? '')

/** A link as the reader should follow it: absolute, on www.planogressurs.no, without Next's deployment marker. */
function absolute(href: string): string {
  if (!href || /^(mailto|tel):/i.test(href)) return href
  try {
    const url = new URL(href, siteUrl)
    url.searchParams.delete('dpl')
    return url.href
  } catch {
    return href
  }
}

/** The page's own title and meta description, for the front matter. */
function head(html: string): { title: string; description: string } {
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim()
  const meta = html.match(/<meta[^>]+name="description"[^>]*>/i)?.[0] ?? ''
  return { title, description: attr(meta, 'content').trim() }
}

/**
 * The page's <main> as Markdown: headings, paragraphs, lists, links, bold, tables and the FAQ's questions.
 * Scripts, pictures, buttons, forms and the breadcrumb trail are left out: an agent wants the words.
 */
export function htmlToMarkdown(html: string, path: string): string {
  const { title, description } = head(html)
  const start = html.search(/<main[\s>]/i)
  const end = html.lastIndexOf('</main>')
  let body = start >= 0 && end > start ? html.slice(start, end) : html

  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|template|form|button|video|iframe|nav|select|textarea)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attrs: string, inner: string) => {
      const href = absolute(attr(` ${attrs}`, 'href'))
      // A card that is one big link: the heading inside it becomes the link, the rest stays text.
      if (/<(h[1-6]|p|div)\b/i.test(inner)) {
        let linked = false
        const body = inner.replace(/(<h[1-6]\b[^>]*>)([\s\S]*?)(<\/h[1-6]>)/i, (_m, open: string, text: string, close: string) => {
          linked = true
          return `${open}[${text.replace(/<[^>]+>/g, '').trim()}](${href})${close}`
        })
        return linked || !href ? body : `${body} [${href}](${href})`
      }
      const label = inner.replace(/<[^>]+>/g, '').trim()
      return label && href ? ` [${label}](${href}) ` : label
    })
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level: string, text: string) => `\n\n${'#'.repeat(Number(level))} ${text.trim()}\n\n`)
    .replace(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi, (_, text: string) => `\n\n### ${text.trim()}\n\n`)
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _tag: string, text: string) => (text.trim() ? `**${text.trim()}**` : ''))
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<thead\b[^>]*>([\s\S]*?)<\/thead>/gi, (_, inner: string) => `${inner}\n|${' --- |'.repeat((inner.match(/<th\b/gi) ?? []).length)}`)
    .replace(/<tr\b[^>]*>/gi, '\n|')
    .replace(/<\/t[hd]>/gi, ' |')
    .replace(/<\/(p|div|section|article|header|footer|ul|ol|table|details|dl|dt|dd|figure|blockquote|aside)>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')

  const text = decode(body)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, index, all) => !(line === '' && all[index - 1] === ''))
    .join('\n')
    .replace(/^- *$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  const url = path === '/' ? siteUrl : `${siteUrl}${path}`
  const front = ['---', `title: ${JSON.stringify(title)}`, `url: ${url}`, ...(description ? [`description: ${JSON.stringify(description)}`] : []), '---']
  return `${front.join('\n')}\n\n${text}\n`
}
