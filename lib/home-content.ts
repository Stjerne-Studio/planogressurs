import { firm, method } from "@/lib/content/firm"

/**
 * The front page's texts as blocks in Stjerne Editor: what each block holds, and today's content as its default.
 * A plain module, so the server and the editor in the browser read the same values (a value exported from a
 * "use client" file reaches the server as a client reference).
 */

export type TextItem = { text: string }
export type Step = { title: string; text: string }

export type HeroProps = {
  eyebrow: string
  title: string
  text: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  /** The big picture behind the text, what it shows (for screen readers), and the place and label under it. */
  image: string
  alt: string
  place: string
  caption: string
}

export const heroDefaults: HeroProps = {
  eyebrow: `Kongsberg · siden ${firm.founded}`,
  title: "Vi forener bebyggelse og landskap.",
  text: "Plan og Ressurs AS er det personlige alternativet for regulering, landskapsarkitektur og eiendomsutvikling. Fra idé til vedtak.",
  primaryLabel: "Se prosjekter",
  primaryHref: "/prosjekter",
  secondaryLabel: "Ta kontakt",
  secondaryHref: "/kontakt",
  image: "/media/hero-gluggelokka.jpg",
  alt: "Gatemiljø med småhus og gangveier i Henrik Ibsens Gate, Kongsberg",
  place: "Henrik Ibsens Gate · Kongsberg",
  caption: "01 — Boliger og landskap",
}

export type OfficeProps = { eyebrow: string; heading: string; text: string }

export const officeDefaults: OfficeProps = {
  eyebrow: "Kontoret",
  heading: "Byen, byggene og mellomrommene som én helhet.",
  text: "Vi er et mindre rådgivningskontor som former fremtidens nærmiljø og utvikler varige verdier i fast eiendom. Arbeidet spenner fra bolig, fritidsbolig og sentrum til næring, skoler, barnehager, torg og plasser. I over 18 år har prosjektene satt spor i landskapsarkitektur, urbanisme og stedsutvikling.",
}

/** One fact per drawing in the strip (components/proof-strip.tsx), so there are at most four. */
export const MAX_FACTS = 4

export type ProofProps = { eyebrow: string; facts: Step[] }

export const proofDefaults: ProofProps = {
  eyebrow: "Forankring",
  facts: [
    { title: "MNLA", text: "Landskapsarkitekt med master fra NMBU" },
    { title: "Sentralt godkjent", text: "Prosjektering av veg, utearealer og landskapsutforming, og søker, i tiltaksklasse 1" },
    { title: `Siden ${firm.founded}`, text: "Fra idé til en plan som kan bygges" },
    { title: "Kontor", text: "Et kontor med rom til å skalere oppdraget" },
  ],
}

export type ProjectsProps = { eyebrow: string; heading: string; linkLabel: string }

export const projectsDefaults: ProjectsProps = {
  eyebrow: "Utvalgte prosjekter",
  heading: "Arbeid som viser bredden.",
  linkLabel: "Hele porteføljen",
}

/** One step per drawing in the process (components/method-list.tsx), so there are at most five. */
export const MAX_STEPS = 5

export type MethodProps = { eyebrow: string; heading: string; steps: Step[] }

export const methodDefaults: MethodProps = {
  eyebrow: "Slik jobber vi",
  heading: "En forutsigbar prosess, fra første avklaring til vedtak.",
  steps: method.map((step) => ({ title: step.title, text: step.text })),
}

export type FaqProps = { eyebrow: string; heading: string; linkLabel: string }

export const faqDefaults: FaqProps = {
  eyebrow: "Ofte stilte spørsmål",
  heading: "Det mange lurer på før de starter.",
  linkLabel: "Alle spørsmål og svar",
}

export const MAX_POINTS = 5

export type ContactProps = {
  eyebrow: string
  heading: string
  text: string
  points: TextItem[]
  buttonLabel: string
  /** The picture behind the section (darkened), and what it shows. */
  image: string
  alt: string
}

export const contactDefaults: ContactProps = {
  eyebrow: "Første avklaring",
  heading: "Har du en tomt, en plan eller et uteareal?",
  text: "Send en kort beskrivelse, så tar vi en første avklaring av rammer, risiko og muligheter.",
  points: [
    { text: "Hvor tomten eller arealet ligger" },
    { text: "Hva du ønsker å få til" },
    { text: "Om det finnes en frist eller en planstatus" },
  ],
  buttonLabel: "Kontakt oss",
  image: "/media/24642679a11048b99fb5a1bbd536de73.jpg",
  alt: "Boligkvartal med grønne tak og felles uteareal",
}
