import type { Metadata } from "next"

import { ContactPageDetails } from "@/components/contact-details"
import { ContactForm } from "@/components/contact-form"
import { firm } from "@/lib/content/firm"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Kontakt",
  description:
    "Kontakt Plan og Ressurs AS. Post- og besøksadresse på Quben i Kongsberg.",
  path: "/kontakt",
})

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">Kontakt</p>
        <h1 className="mt-3 text-5xl md:text-6xl">Ta kontakt</h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          Fortell kort om tomten, planen eller utearealet. Vi tar en første avklaring av rammer, risiko og muligheter.
        </p>
        <ContactPageDetails />
      </div>
      <div className="border border-foreground/15 bg-card p-6 md:p-8">
        <h2 className="text-3xl">Skriv til oss</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Skjemaet sendes til {firm.email}. Vi svarer på e-postadressen du oppgir.
        </p>
        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
