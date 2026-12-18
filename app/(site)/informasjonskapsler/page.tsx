import type { Metadata } from "next"
import Link from "next/link"

import { CookieSettings } from "@/components/cookie-settings"
import { LegalPage, LegalSection } from "@/components/legal-page"
import { cookieCategories, legal } from "@/lib/content/legal"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Informasjonskapsler",
  description:
    `Oversikt over informasjonskapsler og personverninnstillinger hos ${legal.controller}.`,
  path: "/informasjonskapsler",
})

export default function CookiesPage() {
  return (
    <LegalPage kicker="Personverninnstillinger" title="Informasjonskapsler" updated="13. desember 2026">
      <LegalSection title="Slik bruker vi informasjonskapsler">
        <p>
          Informasjonskapsler og lokal lagring gjør det mulig å huske informasjon i nettleseren.
          Hos {legal.controller} er statistikk slått av til du eventuelt sier ja.
          Du kan bruke skjemaet og resten av nettstedet med bare nødvendig drift.
          Slik endrer du valget ditt når som helst.
        </p>
        <CookieSettings />
      </LegalSection>

      <LegalSection title="Kategorier">
        <ul className="space-y-5">
          {cookieCategories.map((category) => (
            <li key={category.id} className="border border-foreground/15 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg text-foreground">{category.title}</h3>
                <p className="text-xs font-semibold tracking-[0.14em] text-lime uppercase">{category.status}</p>
              </div>
              <p className="mt-2">{category.text}</p>
            </li>
          ))}
        </ul>
      </LegalSection>

      <LegalSection title="Hva som lagres i nettleseren din">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-foreground/15 text-foreground">
                <th className="py-2 pr-4 font-medium">Navn</th>
                <th className="py-2 pr-4 font-medium">Type</th>
                <th className="py-2 pr-4 font-medium">Formål</th>
                <th className="py-2 font-medium">Varighet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 pr-4 font-mono text-xs text-foreground">cookie-notice</td>
                <td className="py-2 pr-4">Lokal lagring</td>
                <td className="py-2 pr-4">Husker valget ditt om statistikk</td>
                <td className="py-2">180 dager fra siste valg</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection title="Slik endrer du innstillinger">
        <p>
          Velg «Bare nødvendig» på denne siden eller «Slå av statistikk» nederst på nettstedet.
          Sletter du lokal lagring, spør vi på nytt. Vi respekterer også nettleserens signaler
          «Ikke spor» og Global Privacy Control for valgfri statistikk. Vi bruker ingen markedsføringskapsler.
        </p>
        <p>
          Behandling av personopplysninger utenom cookies er beskrevet i{" "}
          <Link href="/personvern" className="text-foreground underline decoration-lime decoration-2 underline-offset-4">
            personvernerklæringen
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}
