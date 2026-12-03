/**
 * Ofte stilte spørsmål, from the firm's own FAQ on the old site (www.planogressurs.no/faq, archived January 2026).
 * Text as the firm wrote it; one question that appeared twice is listed once. `featured` ones also show on the
 * front page.
 */

export type Faq = { question: string; answer: string[]; featured?: boolean }
export type FaqGroup = { id: string; title: string; items: Faq[] }

export const faqGroups: FaqGroup[] = [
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

export const allFaqs = faqGroups.flatMap((group) => group.items)
export const featuredFaqs = allFaqs.filter((item) => item.featured)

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
