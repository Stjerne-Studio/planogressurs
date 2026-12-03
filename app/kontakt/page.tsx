import type { Metadata } from "next"

import { ContactForm } from "@/components/contact-form"
import { firm } from "@/lib/content/firm"

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt Plan og Ressurs AS. Post- og besøksadresse på Quben i Kongsberg.",
  alternates: { canonical: "/kontakt" },
}

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">Kontakt</p>
        <h1 className="mt-3 text-5xl md:text-6xl">Ta kontakt</h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          Fortell kort om tomten, planen eller utearealet. Vi tar en første avklaring av rammer, risiko og muligheter.
        </p>
        <dl className="mt-8 space-y-5 text-sm">
          <div>
            <dt className="text-muted-foreground">Besøk og post</dt>
            <dd className="mt-1">
              {firm.street} ({firm.place})
              <br />
              {firm.postalCode} {firm.city}
              <br />
              {firm.hours}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Telefon</dt>
            <dd className="mt-1">
              <a className="underline-offset-4 hover:underline" href={firm.phoneHref}>
                {firm.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">E-post</dt>
            <dd className="mt-1 space-y-1">
              <p>
                Generelt:{" "}
                <a className="underline-offset-4 hover:underline" href={`mailto:${firm.email}`}>
                  {firm.email}
                </a>
              </p>
              <p>
                Daglig leder:{" "}
                <a className="underline-offset-4 hover:underline" href={`mailto:${firm.leaderEmail}`}>
                  {firm.leaderEmail}
                </a>
              </p>
              <p>
                Faktura:{" "}
                <a className="underline-offset-4 hover:underline" href={`mailto:${firm.invoiceEmail}`}>
                  {firm.invoiceEmail}
                </a>
              </p>
            </dd>
          </div>
        </dl>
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
