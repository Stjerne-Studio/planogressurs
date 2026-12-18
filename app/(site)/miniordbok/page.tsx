import type { Metadata } from "next"
import Link from "next/link"

import { Reveal } from "@/components/reveal"
import { firm } from "@/lib/content/firm"
import { glossary } from "@/lib/content/glossary"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Miniordbok",
  description:
    "Korte forklaringer på ord i arealplanlegging og eiendomsutvikling: BYA, BRA, reguleringsplan, hensynssone, LNFR, ROS-analyse og KI i planarbeid.",
  path: "/miniordbok",
})

function termId(term: string) {
  return term
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export default function GlossaryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Miniordbok",
    url: `${firm.url}/miniordbok`,
    inLanguage: "nb-NO",
    publisher: { "@id": `${firm.url}/#firma` },
    hasDefinedTerm: glossary.flatMap((group) =>
      group.terms.map((item) => ({
        "@type": "DefinedTerm",
        name: item.term,
        description: item.definition,
        url: `${firm.url}/miniordbok#${termId(item.term)}`,
      })),
    ),
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">Miniordbok</p>
        <h1 className="mt-3 max-w-3xl text-5xl md:text-6xl">Plan- og eiendomsord, forklart kort.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Begrepene som går igjen i reguleringsplaner, byggesaker og eiendomsutvikling. Vil du lese mer, se{" "}
          <Link href="/fagartikler" className="text-foreground underline decoration-lime decoration-2 underline-offset-4">
            fagartiklene
          </Link>{" "}
          eller{" "}
          <Link href="/faq" className="text-foreground underline decoration-lime decoration-2 underline-offset-4">
            ofte stilte spørsmål
          </Link>
          .
        </p>
      </Reveal>

      <div className="mt-14 space-y-16">
        {glossary.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="text-3xl">{group.title}</h2>
            <dl className="mt-6 grid border-t border-foreground/15 md:grid-cols-2 md:gap-x-12">
              {group.terms.map((item) => (
                <div key={item.term} id={termId(item.term)} className="scroll-mt-24 border-b border-foreground/15 py-5">
                  <dt className="text-lg font-medium">{item.term}</dt>
                  <dd className="mt-1.5 leading-relaxed text-muted-foreground">{item.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  )
}
