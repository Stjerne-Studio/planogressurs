import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage, LegalSection } from "@/components/legal-page"
import { legal } from "@/lib/content/legal"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Personvernerklæring",
  description:
    `Slik behandler ${legal.controller} personopplysninger på nettsiden og i henvendelser.`,
  path: "/personvern",
})

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="Personvern"
      title="Personvernerklæring"
      updated="13. desember 2026"
    >
      <LegalSection title="1. Hvilke opplysninger samler vi inn?">
        <p>Vi kan samle inn følgende typer personopplysninger:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Navn, e-postadresse, eventuelt telefonnummer og det du skriver om oppdraget og typen tjeneste du ønsker.
            Vi trenger navn, e-post og en kort beskrivelse for å behandle forespørselen via nettsiden.
            Du kan også ringe oss.
          </li>
          <li>
            For å sikre drift og stanse misbruk behandler vi IP-adresse, tekniske nettleseropplysninger
            og tidspunkt. Vi begrenser gjentatte innsendinger i et tidsvindu på ti minutter.
          </li>
          <li>
            Bare hvis du godtar statistikk, måler vi sidevisninger, henvisende side, nettleser,
            enhetstype, land, omtrentlig sted ut fra IP-adressen, lesedybde og klikk utenfor skjemaer.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="2. Formål med behandlingen">
        <p>Vi behandler opplysningene dine for å:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            besvare henvendelser du sender oss via kontaktskjema eller e-post
          </li>
          <li>
            gi deg relevant informasjon om våre tjenester innen plan og
            arkitektur
          </li>
          <li>ivareta nettsidens funksjonalitet og brukeropplevelse</li>
          <li>se hvilke sider som blir brukt, slik at vi kan gjøre nettsiden bedre</li>
          <li>oppfylle juridiske forpliktelser</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Behandlingsansvarlig">
        <p>
          Behandlingsansvarlig er {legal.controller}, org.nr. {legal.orgNumber},{" "}
          {legal.street}, {legal.postalCode} {legal.city}.
        </p>
      </LegalSection>

      <LegalSection title="4. Behandlingsgrunnlag">
        <p>Behandlingen av personopplysninger skjer på grunnlag av:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Vi behandler det som er nødvendig for å gi deg et tilbud du ber om eller oppfylle en avtale med deg (GDPR artikkel 6 nr. 1 bokstav b).</li>
          <li>Vi har en berettiget interesse i å besvare andre spørsmål, følge opp kontaktpersoner i bedrifter og beskytte nettsiden mot misbruk (bokstav f). Du kan protestere på denne behandlingen.</li>
          <li>Vi bruker samtykke for valgfri statistikk (bokstav a). Velg «Slå av statistikk» nederst på siden for å trekke det tilbake.</li>
          <li>Vi oppbevarer regnskapsmateriale når bokføringsreglene krever det (bokstav c).</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Lagring og sletting">
        <p>
          Vi behandler henvendelsen i e-postsystemet vårt. Vi sletter den når saken er avsluttet,
          med mindre den trengs for å følge opp en avtale, et rettskrav eller en lovpålagt plikt.
          Skjemaet har ikke noe eget meldingsarkiv på nettsiden.
        </p>
        <p>
          Vi bruker tekniske logger til feilsøking, sikkerhet og kontroll av e-postleveranser.
          Driftsportalen er satt opp med en slettefrist på 400 dager for hendelser om skjemadrift.
          Klikkdata i portalen har en frist på 90 dager og statistikk om sidebesøk 14 måneder.
          Valget om statistikk gjelder i 180 dager eller til du endrer eller sletter det.
        </p>
      </LegalSection>

      <LegalSection title="6. Dine rettigheter">
        <p>Som registrert har du rett til å:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>be om innsyn i hvilke opplysninger vi har om deg</li>
          <li>få rettet eller slettet opplysninger</li>
          <li>
            be om begrensning av behandlingen, og motsette deg behandling som
            bygger på berettiget interesse
          </li>
          <li>
            få utlevert opplysninger i et maskinlesbart format
            (dataportabilitet) der det gjelder
          </li>
          <li>
            trekke tilbake samtykke når som helst, uten at det påvirker
            lovligheten av behandlingen før tilbaketrekkingen
          </li>
        </ul>
        <p>
          Du kan også klage til Datatilsynet. Se{" "}
          <a
            href={legal.datatilsynet}
            className="text-foreground underline decoration-lime decoration-2 underline-offset-4"
          >
            datatilsynet.no
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. Deling av opplysninger">
        <p>
          Vercel drifter nettstedet og kontrollerer skjemaet for misbruk med BotID.
          Brevo leverer henvendelsen til vår e-postleverandør og kan lagre leveringslogger og e-postkopier. Brevo sender også en kort bekreftelse til adressen du fyller inn.
          Stjerne Studio drifter løsningen og følger opp feil og leveringsstatus.
          Driftsportalen lagrer ikke meldingsteksten. Vercel og Stjerne Studio behandler
          besøksstatistikk når du velger det.
        </p>
        <p>
          Leverandører kan behandle data utenfor EØS, blant annet i USA.
          Overføringer krever et gyldig grunnlag, for eksempel en beslutning om tilstrekkelig beskyttelsesnivå
          eller EUs standardavtaleklausuler med nødvendige tilleggstiltak. Kontakt oss for opplysninger om
          aktuelle land, vilkår og kopi av garantiene.
        </p>
      </LegalSection>

      <LegalSection title="8. Informasjonskapsler (cookies)">
        <p>
          Du kan lese om sikkerhetskontroll, lokal lagring og valgfri statistikk under{" "}
          <Link
            href="/informasjonskapsler"
            className="text-foreground underline decoration-lime decoration-2 underline-offset-4"
          >
            informasjonskapsler og personverninnstillinger
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="9. Endringer i personvernerklæringen">
        <p>
          Vi kan oppdatere denne erklæringen ved behov. Endringer vil bli
          publisert på denne siden med ny oppdateringsdato.
        </p>
      </LegalSection>

      <LegalSection title="10. Kontakt">
        <p>
          Har du spørsmål om vår behandling av personopplysninger? Ta kontakt
          med oss:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            E-post:{" "}
            <a
              href={`mailto:${legal.privacyEmail}`}
              className="text-foreground underline decoration-lime decoration-2 underline-offset-4"
            >
              {legal.privacyEmail}
            </a>
          </li>
          <li>
            Telefon:{" "}
            <a
              href={legal.phoneHref}
              className="text-foreground underline decoration-lime decoration-2 underline-offset-4"
            >
              {legal.phone}
            </a>
          </li>
          <li>
            Adresse: {legal.street}, {legal.postalCode} {legal.city}
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  )
}
