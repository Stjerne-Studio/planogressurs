import type { MetadataRoute } from "next"

import { firm } from "@/lib/content/firm"
import { articles } from "@/lib/content/articles"
import { projects } from "@/lib/content/projects"
import { staticPaths } from "@/lib/pages"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-03")
  const staticRoutes = staticPaths.map((path) => ({
    url: `${firm.url}${path || "/"}`,
    lastModified,
  }))

  const projectRoutes = projects.map((project) => ({
    url: `${firm.url}/prosjekter/${project.slug}`,
    lastModified,
  }))

  const articleRoutes = articles.map((article) => ({
    url: `${firm.url}/fagartikler/${article.slug}`,
    lastModified,
  }))

  return [...staticRoutes, ...projectRoutes, ...articleRoutes]
}
