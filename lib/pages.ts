import { articles } from "@/lib/content/articles"
import { projects } from "@/lib/content/projects"

/** The site's own pages (not projects and articles), in the order the sitemap lists them. "" is the front page. */
export const staticPaths = [
  "",
  "/tjenester",
  "/prosjekter",
  "/om",
  "/kontakt",
  "/faq",
  "/fagartikler",
  "/miniordbok",
  "/personvern",
  "/informasjonskapsler",
  "/vilkar",
] as const

/** The legal pages: in the sitemap and as Markdown, but left out of /llms-full.txt. */
export const legalPaths = ["/personvern", "/informasjonskapsler", "/vilkar"]

/** Every public page's path, "/" for the front page: the sitemap, Markdown for agents and /llms-full.txt. */
export function allPaths(): string[] {
  return [
    ...staticPaths.map((path) => path || "/"),
    ...projects.map((project) => `/prosjekter/${project.slug}`),
    ...articles.map((article) => `/fagartikler/${article.slug}`),
  ]
}

const sectionLabels: Record<string, string> = {
  "/tjenester": "Tjenester",
  "/prosjekter": "Prosjekter",
  "/om": "Om",
  "/kontakt": "Kontakt",
  "/faq": "Ofte stilte spørsmål",
  "/fagartikler": "Fagartikler",
  "/miniordbok": "Miniordbok",
  "/personvern": "Personvernerklæring",
  "/informasjonskapsler": "Informasjonskapsler",
  "/vilkar": "Bruksvilkår",
}

/** Each page's name in the breadcrumb trail (components/breadcrumb-data.tsx), by path. */
export function pageLabels(): Record<string, string> {
  return {
    ...sectionLabels,
    ...Object.fromEntries(projects.map((project) => [`/prosjekter/${project.slug}`, project.title])),
    ...Object.fromEntries(articles.map((article) => [`/fagartikler/${article.slug}`, article.title])),
  }
}
