import { firm } from "@/lib/content/firm"

export const dynamic = "force-static"

/** AI services that fetch pages when someone asks them something: ChatGPT, Claude and Perplexity search. */
const AI_SEARCH = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"]

/** Crawlers that let language models learn from the site, and Google's and Apple's switches for their AI. */
const AI_TRAINING = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "meta-externalagent"]

/**
 * Plan og Ressurs' choice: may language models learn about the firm from the site? Open, as the site always was
 * (robots.txt let everyone in), so ChatGPT, Claude and Gemini know the firm without searching first. False closes it.
 */
const ALLOW_AI_TRAINING = true

const group = (agents: string[], ...rules: string[]) => [...agents.map((agent) => `User-agent: ${agent}`), ...rules].join("\n")

/**
 * robots.txt as text, not app/robots.ts: Next's robots file can't write Content-Signal (contentsignals.org).
 * Search engines and AI search are let in by name too, so the choice is explicit. /api is only forms and webhooks.
 */
export function GET() {
  const body = [
    `# ${firm.name} – ${firm.url.replace(/^https:\/\//, "")}`,
    "",
    "User-agent: *",
    `Content-Signal: search=yes, ai-input=yes, ai-train=${ALLOW_AI_TRAINING ? "yes" : "no"}`,
    "Allow: /",
    "Disallow: /api/",
    "",
    "# KI-søk og KI-assistenter: henter sider når noen spør om arealplanlegging, landskapsarkitektur og lignende",
    group(AI_SEARCH, "Allow: /", "Disallow: /api/"),
    "",
    "# Språkmodeller som lærer av åpne nettsider",
    group(AI_TRAINING, ...(ALLOW_AI_TRAINING ? ["Allow: /", "Disallow: /api/"] : ["Disallow: /"])),
    "",
    `Sitemap: ${firm.url}/sitemap.xml`,
  ]
  return new Response(`${body.join("\n")}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  })
}
