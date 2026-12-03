import type { Metadata } from "next"
import Link from "next/link"

import { FaqList, FaqSchema } from "@/components/faq-list"
import { Reveal } from "@/components/reveal"
import { allFaqs, faqGroups } from "@/lib/content/faq"

export const metadata: Metadata = {
  title: "Ofte stilte spørsmål",
  description:
    "Svar på vanlige spørsmål om reguleringsplan, planprosess, landskapsarkitektur, eiendomsutvikling og bruk av KI i planarbeid.",
  alternates: { canonical: "/faq" },
}

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <FaqSchema items={allFaqs} />
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">FAQ</p>
        <h1 className="mt-3 max-w-3xl text-5xl md:text-6xl">Ofte stilte spørsmål</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Korte svar om reguleringsplaner, planprosess, uterom og eiendomsutvikling. Finner du ikke svaret,{" "}
          <Link href="/kontakt" className="text-foreground underline decoration-lime decoration-2 underline-offset-4">
            ta kontakt
          </Link>{" "}
          for en uforpliktende vurdering.
        </p>
      </Reveal>

      <nav aria-label="Temaer" className="mt-10 flex flex-wrap gap-2">
        {faqGroups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="border border-foreground/20 px-3 py-1.5 text-sm hover:border-foreground/50"
          >
            {group.title}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {faqGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="mb-4 text-3xl">{group.title}</h2>
            <FaqList items={group.items} schema={false} />
          </section>
        ))}
      </div>
    </div>
  )
}
