import type { PuckData } from "@stjerne/editor/protocol"

/**
 * Ofte stilte spørsmål: edited by the firm in Stjerne Editor, as the page /faq (faqConfig in stjerne.config.tsx).
 * The published questions are what /faq shows, what the front page picks its `featured` ones from, the FAQPage data
 * for Google and the list in /llms.txt.
 *
 * The defaults below are the first draft, and what the site shows until /faq is published: the firm's own FAQ on
 * the old site (www.planogressurs.no/faq, archived January 2026), text as the firm wrote it; one question that
 * appeared twice is listed once.
 */

export type Faq = { question: string; answer: string[]; featured?: boolean }
export type FaqGroup = { id: string; title: string; items: Faq[] }

const defaultGroups: FaqGroup[] = [
  {
    id: "firma",
    title: "Om Plan og Ressurs",
    items: [
      {
        question: "Hva gjør Plan og Ressurs AS?",
        answer: [
          "Plan og Ressurs AS er et rådgivningsfirma innen arealplanlegging, reguleringsplaner, landskapsarkitektur og eiendomsutvikling. Vi bistår med analyser, strategier og komplette planprosesser – fra tidlig vurdering til politisk vedtak.",
        ],
        featured: true,
      },
      {
        question: "Hvor jobber Plan og Ressurs AS geografisk?",
        answer: ["Vi arbeider i hele landet, med hovedvekt i Buskerud, Vestfold, Telemark, Akershus og Oslo."],
        featured: true,
      },
      {
        question: "Hvem er typiske kunder hos Plan og Ressurs AS?",
        answer: [
          "Eiendomsutviklere, entreprenører, arkitekter, boligbyggere, investorer og privatpersoner som skal utvikle eller bygge på egen eiendom.",
        ],
      },
      {
        question: "Kan privatpersoner bruke Plan og Ressurs AS?",
        answer: ["Ja. Vi bistår privatpersoner med tomtedeling, boligutvikling, reguleringsplan og dispensasjon."],
      },
      {
        question: "Hjelper Plan og Ressurs AS med tomtevurdering før kjøp?",
        answer: ["Ja. Vi gjennomfører rask og faglig tomtevurdering før kjøp eller opsjon."],
      },
      {
        question: "Når bør man ta kontakt med planfaglig rådgiver?",
        answer: ["I tidlig fase – før du kontakter kommunen og før du låser prosjektet i én retning."],
        featured: true,
      },
      {
        question: "Hvordan tar man kontakt?",
        answer: ["Via nettsiden eller direkte for en uforpliktende vurdering."],
      },
    ],
  },
  {
    id: "reguleringsplan",
    title: "Reguleringsplan og planprosess",
    items: [
      {
        question: "Hva er en reguleringsplan?",
        answer: [
          "En reguleringsplan er et juridisk dokument som bestemmer bruk av areal, bygg, utnyttelse, høyder, funksjoner og hensyn innen et avgrenset område. Den er hjemlet i plan- og bygningsloven. En reguleringsplan fastsetter hvordan et område kan brukes og bygges ut.",
        ],
      },
      {
        question: "Når kreves det reguleringsplan?",
        answer: ["Når tiltaket avviker fra gjeldende planer, når området ikke er regulert, eller når kommunen krever plan før byggesøknad."],
      },
      {
        question: "Hvor lang tid tar en reguleringsplanprosess?",
        answer: ["Vanlig tidsbruk er 6–18 måneder, avhengig av kompleksitet, avklaringer og politisk behandling."],
        featured: true,
      },
      {
        question: "Hva påvirker prisen på en reguleringsplan?",
        answer: ["Arealstørrelse, kompleksitet, krav fra kommunen, behov for utredninger og antall revisjoner."],
        featured: true,
      },
      {
        question: "Hvem kan utarbeide en reguleringsplan?",
        answer: ["Fagkyndige rådgivere med kompetanse innen planfag, landskap, miljø, kart og utredninger."],
      },
      {
        question: "Hva inneholder en reguleringsplan?",
        answer: ["Plankart, bestemmelser, planbeskrivelse og relevante utredninger som ROS og konsekvensvurderinger."],
      },
      {
        question: "Hvordan foregår en planprosess?",
        answer: ["Trinnene er: oppstartsmøte → varsling → utarbeidelse av planforslag → høring → politisk behandling → vedtak."],
      },
      {
        question: "Hva er innsigelse i planprosess?",
        answer: ["En formell protest fra myndighet når planen strider mot nasjonale eller regionale interesser."],
      },
      {
        question: "Hvordan håndterer dere innsigelser?",
        answer: ["Ved tidlig avklaring, god dokumentasjon og direkte dialog med sektormyndigheter."],
      },
      {
        question: "Hva er ROS-analyse i planarbeid?",
        answer: ["En risiko- og sårbarhetsanalyse som identifiserer farer som flom, skred, støy, trafikk og miljøhensyn."],
      },
      {
        question: "Hvem er ansvarlig for dialogen med kommunen?",
        answer: ["Tiltakshaver, men rådgiver håndterer prosessen og faglige presentasjoner."],
      },
      {
        question: "Hvordan foregår dialogen med kommunen?",
        answer: ["Gjennom oppstartsmøter, avklaringsmøter og løpende dialog basert på faglig dokumentasjon."],
      },
    ],
  },
  {
    id: "landskap",
    title: "Landskapsarkitektur",
    items: [
      {
        question: "Hva gjør en landskapsarkitekt i et prosjekt?",
        answer: [
          "Analyserer terreng og omgivelser, utformer uteområder, planlegger grøntstruktur, styrer overvannsløsninger og sikrer universell utforming.",
          "Landskapsarkitekten arbeider også med regulering, urbanisme og arealplanlegging, by- og tettstedsutvikling.",
        ],
      },
      {
        question: "Hvorfor er landskapsarkitektur viktig i utviklingsprosjekter?",
        answer: ["Den sikrer bedre funksjon, estetikk, klimatilpasning, naturkvalitet og brukeropplevelse."],
      },
      {
        question: "Hva er en utomhusplan?",
        answer: ["En plan som viser utforming av utearealer: terreng, ganglinjer, vegetasjon, lekearealer, vannhåndtering og materialbruk."],
      },
      {
        question: "Hva er en stedsanalyse?",
        answer: ["En systematisk vurdering av et områdes identitet, kvaliteter, utfordringer, struktur, funksjoner og muligheter."],
      },
    ],
  },
  {
    id: "eiendom",
    title: "Eiendomsutvikling og tomt",
    items: [
      {
        question: "Hvordan starter man et eiendomsutviklingsprosjekt?",
        answer: ["Med tidlig fase-analyse: reguleringsstatus, potensial, marked, økonomi og dialog med kommunen."],
      },
      {
        question: "Hva er tomteanalyse?",
        answer: ["En vurdering av utviklingspotensialet til en eiendom basert på regulering, lover, utnyttelse, risiko og muligheter."],
      },
      {
        question: "Hva er en mulighetsstudie?",
        answer: ["En tidlig, strategisk vurdering av alternative utviklingsscenarier for et område eller en tomt."],
      },
      {
        question: "Hvorfor bruke konseptstudier?",
        answer: ["For å tydeliggjøre tidlige ideer, teste scenarier og skape grunnlag for reguleringsarbeid og myndighetsdialog."],
      },
      {
        question: "Hva er en volumanalyse?",
        answer: ["En visualisering av mulige byggvolumer som viser høyder, plassering og utnyttelse innenfor regelverket."],
      },
      {
        question: "Hva er arealstrategi i eiendomsutvikling?",
        answer: ["Arealstrategi er en plan for hvordan en eiendom skal utvikles innenfor juridiske, tekniske og økonomiske rammer."],
      },
      {
        question: "Hvordan reduserer man risiko i eiendomsutvikling?",
        answer: ["Gjennom tidlig arealanalyse, realistisk volumstudie, god dialog med kommunen og riktig valg av planstrategi."],
      },
    ],
  },
  {
    id: "ki",
    title: "KI i planarbeid",
    items: [
      {
        question: "Bruker Plan og Ressurs AS AI i planarbeid?",
        answer: ["Ja. AI brukes til tidligfase analyser, volumstudier, kvalitetskontroll og visualisering."],
      },
      {
        question: "Hvordan brukes AI i eiendoms- og reguleringsplanarbeid?",
        answer: [
          "AI brukes til å analysere arealdata, regelverk, terreng, risiko, støy, trafikk, sol/skygge og mulighetsrom. AI kan også foreslå planalternativer.",
        ],
      },
      {
        question: "Kan AI hjelpe med å vurdere om en tomt kan utvikles?",
        answer: [
          "Ja. AI kan raskt sammenstille reguleringsstatus, kartdata, høyder, risiko, støy, flom, kulturminner og lokale bestemmelser for å gi et første objektivt utviklingspotensial.",
        ],
      },
      {
        question: "Hvilke fordeler gir AI i by- og konseptstudier?",
        answer: [
          "AI gjør det mulig å teste flere alternativer raskere, simulere bruksmønstre, mobilitet, klimaeffekter, grønne strukturer og funksjonsprogrammer – noe som styrker tidligfasebeslutninger.",
        ],
      },
      {
        question: "Er digitale analyser godkjent av kommunene?",
        answer: ["Ja, når de er faglig forankret og dokumentert i henhold til krav."],
      },
    ],
  },
]

/** The page /faq as edited in Stjerne Editor. An answer is one text; a blank line starts a new paragraph. */
export type FaqItemProps = { question: string; answer: string; featured: boolean }
export type FaqGroupProps = { title: string; items: FaqItemProps[] }
export type FaqPageProps = { eyebrow: string; heading: string; intro: string; linkLabel: string; groups: FaqGroupProps[] }

export const MAX_FAQ_GROUPS = 12
export const MAX_FAQ_PER_GROUP = 30

export const faqPageDefaults: FaqPageProps = {
  eyebrow: "FAQ",
  heading: "Ofte stilte spørsmål",
  intro: "Korte svar om reguleringsplaner, planprosess, uterom og eiendomsutvikling. Finner du ikke svaret?",
  linkLabel: "Ta kontakt for en uforpliktende vurdering",
  groups: defaultGroups.map((group) => ({
    title: group.title,
    items: group.items.map((item) => ({ question: item.question, answer: item.answer.join("\n\n"), featured: Boolean(item.featured) })),
  })),
}

/** The page as the site shows it: cleaned texts, and groups with an anchor each (#om-plan-og-ressurs). */
export type FaqPage = Omit<FaqPageProps, "groups"> & { groups: FaqGroup[] }

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "")

function slug(title: string) {
  return (
    title
      .toLowerCase()
      .replace(/æ/g, "ae")
      .replace(/ø/g, "o")
      .replace(/å/g, "a")
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "sporsmal"
  )
}

/**
 * The block's props as the site may show them. Fields a page doesn't have fall back to the defaults (so an
 * unpublished /faq shows today's questions); questions without a question or an answer, and groups without any
 * questions, are left out.
 */
export function cleanFaqPage(props: Partial<Record<keyof FaqPageProps, unknown>> | undefined): FaqPage {
  const field = (key: "eyebrow" | "heading" | "intro" | "linkLabel", max: number) =>
    typeof props?.[key] === "string" ? text(props[key], max) : faqPageDefaults[key]
  const rawGroups = Array.isArray(props?.groups) ? props.groups : faqPageDefaults.groups
  const used = new Set<string>()
  const groups = rawGroups.slice(0, MAX_FAQ_GROUPS).flatMap((raw): FaqGroup[] => {
    if (!raw || typeof raw !== "object") return []
    const group = raw as Record<string, unknown>
    const title = text(group.title, 120)
    const items = (Array.isArray(group.items) ? group.items : []).slice(0, MAX_FAQ_PER_GROUP).flatMap((rawItem): Faq[] => {
      if (!rawItem || typeof rawItem !== "object") return []
      const item = rawItem as Record<string, unknown>
      const question = text(item.question, 300)
      const answer = text(item.answer, 4000)
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
        .filter(Boolean)
      if (!question || !answer.length) return []
      return [{ question, answer, featured: item.featured === true }]
    })
    if (!title || !items.length) return []
    let id = slug(title)
    for (let n = 2; used.has(id); n++) id = `${slug(title)}-${n}`
    used.add(id)
    return [{ id, title, items }]
  })
  return {
    eyebrow: field("eyebrow", 80),
    heading: field("heading", 200),
    intro: field("intro", 800),
    linkLabel: field("linkLabel", 80),
    groups,
  }
}

/** The questions on the published /faq page, cleaned; today's questions when it isn't published. */
export function faqFromPage(page: PuckData | null): FaqPage {
  const block = page?.content?.find((item) => item?.type === "Sporsmal")
  return cleanFaqPage(block?.props as Partial<Record<keyof FaqPageProps, unknown>> | undefined)
}

export const allFaqs = (page: FaqPage) => page.groups.flatMap((group) => group.items)
export const featuredFaqs = (page: FaqPage) => allFaqs(page).filter((item) => item.featured)

/** schema.org FAQPage for the questions shown on a page. */
export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
    })),
  }
}
