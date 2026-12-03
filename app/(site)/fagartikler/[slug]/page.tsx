import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { articleCategories, articles, articlesIn, getArticle } from "@/lib/content/articles"
import { firm } from "@/lib/content/firm"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return { title: "Fagartikkel" }
  return {
    title: article.title,
    description: article.summary || article.dek,
    alternates: { canonical: `/fagartikler/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.summary || article.dek },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()
  const category = articleCategories.find((item) => item.id === article.category)!
  const related = articlesIn(article.category).filter((item) => item.slug !== article.slug).slice(0, 3)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary || article.dek,
    inLanguage: "nb-NO",
    url: `${firm.url}/fagartikler/${article.slug}`,
    articleSection: category.title,
    author: { "@type": "Person", name: firm.leader.name, jobTitle: firm.leader.title, sameAs: [firm.leader.linkedin] },
    publisher: { "@id": `${firm.url}/#firma` },
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="mx-auto max-w-3xl px-5 pt-16 pb-10">
        <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">
          <Link href={`/fagartikler#${category.anchor}`} className="underline decoration-lime decoration-2 underline-offset-4">
            {category.title}
          </Link>
          <span className="text-muted-foreground"> · Artikkel {article.number}</span>
        </p>
        <h1 className="mt-3 text-4xl leading-tight md:text-5xl">{article.title}</h1>
        {article.dek ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{article.dek}</p> : null}
        <p className="mt-6 border-t border-foreground/15 pt-4 text-sm text-muted-foreground">
          Av {firm.leader.name}, {firm.leader.title.replace(/ og daglig leder$/, "")}
        </p>
      </header>

      <div className="mx-auto max-w-3xl space-y-5 px-5 pb-14 text-base leading-relaxed md:text-[17px]">
        {article.body.map((block, index) => {
          if (block.type === "h2") {
            return (
              <h2 key={index} className="pt-6 text-2xl leading-snug">
                {block.text}
              </h2>
            )
          }
          if (block.type === "ul") {
            return (
              <ul key={index} className="list-disc space-y-1.5 pl-6 marker:text-lime">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )
          }
          return <p key={index}>{block.text}</p>
        })}
        <p className="pt-4">
          <Link href="/kontakt" className="font-semibold underline decoration-lime decoration-2 underline-offset-4">
            Ta kontakt for en uforpliktende vurdering
          </Link>
        </p>
      </div>

      {related.length > 0 ? (
        <aside className="border-t border-foreground/15">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="text-3xl">Mer om {category.title.toLowerCase()}</h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/fagartikler/${item.slug}`} className="group block border-t border-foreground/15 pt-4">
                    <span className="font-mono text-xs text-muted-foreground">{String(item.number).padStart(2, "0")}</span>
                    <span className="mt-2 block text-lg leading-snug underline-offset-4 group-hover:underline">{item.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{item.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/fagartikler"
              className="mt-10 inline-block text-xs font-semibold tracking-[0.14em] uppercase underline decoration-lime decoration-2 underline-offset-4"
            >
              Alle fagartikler
            </Link>
          </div>
        </aside>
      ) : null}
    </article>
  )
}
