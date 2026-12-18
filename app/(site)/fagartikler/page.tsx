import type { Metadata } from "next"
import Link from "next/link"

import { Reveal } from "@/components/reveal"
import { articleCategories, articlesIn } from "@/lib/content/articles"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Fagartikler",
  description:
    "Fagartikler om eiendomsutvikling, landskapsarkitektur og arealplanlegging: tomtekjøp, tidligfase, reguleringsplan, innsigelser, ROS og bruk av KI.",
  path: "/fagartikler",
})

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">Fagartikler</p>
        <h1 className="mt-3 max-w-3xl text-5xl md:text-6xl">Det vi har lært, skrevet ned.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Praktiske gjennomganger av tidligfase, planprosess og uterom, for utviklere, entreprenører, kommuner og
          private. Ord du ikke kjenner finner du i{" "}
          <Link href="/miniordbok" className="text-foreground underline decoration-lime decoration-2 underline-offset-4">
            miniordboka
          </Link>
          .
        </p>
      </Reveal>

      <nav aria-label="Kategorier" className="mt-10 flex flex-wrap gap-2">
        {articleCategories.map((category) => (
          <a
            key={category.id}
            href={`#${category.anchor}`}
            className="border border-foreground/20 px-3 py-1.5 text-sm hover:border-foreground/50"
          >
            {category.title}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {articleCategories.map((category) => (
          <section key={category.id} id={category.anchor} className="scroll-mt-24">
            <h2 className="text-3xl">{category.title}</h2>
            <ol className="mt-6 divide-y divide-foreground/15 border-y border-foreground/15">
              {articlesIn(category.id).map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/fagartikler/${article.slug}`}
                    className="group grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
                  >
                    <span className="font-mono text-sm text-muted-foreground tabular-nums">
                      {String(article.number).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-xl leading-snug underline-offset-4 group-hover:underline md:text-2xl">
                        {article.title}
                      </span>
                      <span className="mt-2 block max-w-3xl leading-relaxed text-muted-foreground">{article.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}
