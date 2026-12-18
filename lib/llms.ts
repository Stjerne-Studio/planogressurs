import { getStjernePage } from "@stjerne/editor/content"

import { articleCategories, articlesIn } from "@/lib/content/articles"
import { faqFromPage } from "@/lib/content/faq"
import { glossary } from "@/lib/content/glossary"
import { firm, nav } from "@/lib/content/firm"
import { projects } from "@/lib/content/projects"
import { services } from "@/lib/content/services"
import { categoryLabel } from "@/lib/content/types"

/**
 * /llms.txt (llmstxt.org): the firm in plain text for ChatGPT, Claude and Perplexity. Built from the same content
 * files as the pages, so a new project or service shows up here on the next deploy. Ofte stilte spørsmål is the
 * page /faq as published in Stjerne Editor. /llms-full.txt starts with the same text and adds every page as Markdown
 * (lib/markdown.ts).
 */
export async function llmsText(): Promise<string> {
  const { groups: faqGroups } = faqFromPage(await getStjernePage("/faq"))
  const lines = [
    `# ${firm.name}`,
    "",
    `> Rådgivningskontor for areal og landskap på ${firm.place} i ${firm.city}, etablert i ${firm.founded}. Arbeider med arealplanlegging, landskapsarkitektur og eiendomsutvikling for utbyggere, entreprenører, kommuner og private, fra idé til vedtak. Sentralt godkjent.`,
    "",
    "Alt innhold på nettsiden er på norsk (bokmål).",
    "",
    "## Tjenester",
    "",
    ...services.flatMap((service) => [
      `### ${service.title}`,
      "",
      service.lead,
      "",
      ...service.offers.map((offer) => `- ${offer}`),
      "",
    ]),
    "## Sider",
    "",
    `- [Forside](${firm.url}/): tjenester, utvalgte prosjekter og arbeidsmetode`,
    ...nav.map((item) => `- [${item.label}](${firm.url}${item.href})`),
    `- [Ofte stilte spørsmål](${firm.url}/faq)`,
    `- [Fagartikler](${firm.url}/fagartikler)`,
    `- [Miniordbok](${firm.url}/miniordbok)`,
    "",
    `Hele nettsiden som tekst: ${firm.url}/llms-full.txt. Hver side finnes også som Markdown: be om den med Accept: text/markdown.`,
    "",
    "## Prosjekter",
    "",
    ...projects.map(
      (project) =>
        `- [${project.title}](${firm.url}/prosjekter/${project.slug}): ${project.summary} (${categoryLabel(project.category)}, ${project.location}, ${project.year})`,
    ),
    "",
    "## Fagartikler",
    "",
    ...articleCategories.flatMap((category) => [
      `### ${category.title}`,
      "",
      ...articlesIn(category.id).map((article) => `- [${article.title}](${firm.url}/fagartikler/${article.slug}): ${article.summary}`),
      "",
    ]),
    "## Miniordbok",
    "",
    ...glossary.flatMap((group) => group.terms.map((item) => `- **${item.term}**: ${item.definition}`)),
    "",
    "## Ofte stilte spørsmål",
    "",
    ...faqGroups.flatMap((group) => [
      `### ${group.title}`,
      "",
      ...group.items.flatMap((item) => [`**${item.question}**`, item.answer.join(" "), ""]),
    ]),
    "## Kontakt",
    "",
    `- ${firm.name}, org.nr. ${firm.orgNumber}`,
    `- ${firm.street}, ${firm.place}, ${firm.postalCode} ${firm.city}`,
    `- Telefon: ${firm.phone}`,
    `- E-post: ${firm.email}`,
    `- Åpent: ${firm.hours}`,
    `- Daglig leder: ${firm.leader.name}, ${firm.leader.title.replace(/ og daglig leder$/, "")}`,
    "",
  ]
  return lines.join("\n")
}
