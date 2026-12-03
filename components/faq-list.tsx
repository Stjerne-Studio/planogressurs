import { Plus } from "lucide-react"

import { faqJsonLd, type Faq } from "@/lib/content/faq"

/** Questions as open/close rows, with FAQPage structured data for the same questions. */
/** Set `schema={false}` when the page emits one FAQPage for several lists (Google wants one per page). */
export function FaqList({ items, headingLevel = 3, schema = true }: { items: Faq[]; headingLevel?: 2 | 3; schema?: boolean }) {
  const Heading = headingLevel === 2 ? "h2" : "h3"
  return (
    <>
      {schema ? <FaqSchema items={items} /> : null}
      <div className="divide-y divide-foreground/15 border-y border-foreground/15">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <Heading className="text-lg leading-snug md:text-xl">{item.question}</Heading>
              <Plus
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <div className="max-w-3xl space-y-3 pb-6 text-base leading-relaxed text-muted-foreground">
              {item.answer.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </>
  )
}

export function FaqSchema({ items }: { items: Faq[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)).replace(/</g, "\\u003c") }}
    />
  )
}
