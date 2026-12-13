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
    title: "Drift og sikkerhet",
    status: "Nødvendig",
    text: "Vercel leverer nettsiden. Når du sender skjemaet, bruker vi BotID for å stanse automatisert misbruk. Kontrollen kan bruke tekniske signaler fra enheten, nettleseren og forbindelsen din.",
  },
  {
    id: "choice",
    title: "Ditt valg",
    status: "Lokal lagring",
    text: "Vi lagrer valget, versjonen av spørsmålet og tidspunktet på enheten din for å huske både ja og nei. Hvis lagring er blokkert, gjelder valget bare til du laster siden på nytt.",
  },
  {
    id: "statistics",
    title: "Statistikk",
    status: "Valgfritt",
    text: "Når du sier ja, teller Vercel Web Analytics sidevisninger. Stjerne Studio måler klikk utenfor skjemaer, lesedybde og omtrentlig sted. Dette hjelper oss å forbedre sidene. Vi bruker ikke statistikken til annonsering.",
  },
] as const
