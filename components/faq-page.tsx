import Link from "next/link"

import { FaqList, FaqSchema } from "@/components/faq-list"
import { Reveal } from "@/components/reveal"
import { allFaqs, type FaqPage } from "@/lib/content/faq"

/** The page /faq, from the questions in Stjerne Editor (cleanFaqPage in lib/content/faq.ts). */
export function FaqPageView(page: FaqPage) {
  const { eyebrow, heading, intro, linkLabel, groups } = page
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      {groups.length ? <FaqSchema items={allFaqs(page)} /> : null}
      <Reveal>
        {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">{eyebrow}</p> : null}
        <h1 className="mt-3 max-w-3xl text-5xl md:text-6xl">{heading || "Ofte stilte spørsmål"}</h1>
        {intro ? <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
        {linkLabel ? (
          <Link
            href="/kontakt"
            className="mt-6 inline-block text-xs font-semibold tracking-[0.14em] uppercase underline decoration-lime decoration-2 underline-offset-4"
          >
            {linkLabel}
          </Link>
        ) : null}
      </Reveal>

      {groups.length > 1 ? (
        <nav aria-label="Temaer" className="mt-10 flex flex-wrap gap-2">
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="border border-foreground/20 px-3 py-1.5 text-sm hover:border-foreground/50"
            >
              {group.title}
            </a>
          ))}
        </nav>
      ) : null}

      <div className="mt-14 space-y-16">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="mb-4 text-3xl">{group.title}</h2>
            <FaqList items={group.items} schema={false} />
          </section>
        ))}
      </div>
    </div>
  )
}
