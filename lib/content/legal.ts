import { firm } from "@/lib/content/firm"

export const legal = {
  controller: firm.name,
  orgNumber: firm.orgNumber,
  email: firm.email,
  privacyEmail: firm.leaderEmail,
  phone: firm.phone,
  phoneHref: firm.phoneHref,
  street: `${firm.street} (${firm.place})`,
  postalCode: firm.postalCode,
  city: firm.city,
  updated: "1. oktober 2025",
  datatilsynet: "https://www.datatilsynet.no",
} as const

export const legalNav = [
  { href: "/personvern", label: "Personvern" },
  { href: "/informasjonskapsler", label: "Informasjonskapsler" },
  { href: "/vilkar", label: "Vilkår" },
] as const

export const cookieCategories = [
  {
    id: "necessary",
    title: "Nødvendige",
    status: "Ikke i bruk",
    text: "Brukes for at nettsiden skal fungere, for eksempel innlogging, skjemaer og språkvalg. Slike kan ikke slås av. Denne nettsiden setter ingen nødvendige HTTP-cookies i dag.",
  },
  {
    id: "functional",
    title: "Funksjonelle",
    status: "I bruk",
    text: "Forbedrer opplevelsen, for eksempel ved å huske valget ditt om statistikk. Ingen opplysninger sendes til oss.",
  },
  {
    id: "statistics",
    title: "Statistikk og analyse",
    status: "I bruk, uten cookies",
    text: "Hjelper oss å forstå hvordan nettsiden brukes. Vercel Web Analytics teller sidevisninger. Hvis du godtar statistikk, registrerer Stjerne Studio, som drifter nettsiden, også hvor på sidene det klikkes, hvor langt ned de leses og omtrentlig sted (fylke og by). Verktøyene setter ikke informasjonskapsler, lagrer ingenting i nettleseren din, lagrer ikke IP-adressen din og brukes ikke til markedsføring.",
  },
  {
    id: "marketing",
    title: "Markedsføring",
    status: "Ikke i bruk",
    text: "Brukes til å vise relevante annonser eller innhold på andre plattformer. Per i dag benytter ikke Plan og Ressurs AS målrettet annonsering eller deling av data til tredjeparter for markedsføring.",
  },
] as const
