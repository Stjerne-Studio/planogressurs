/**
 * Miniordbok, from the firm's old site (www.planogressurs.no/miniordbok, archived January 2026). Text as the firm
 * wrote it; terms that appeared twice are listed once.
 */

export type GlossaryTerm = { term: string; definition: string }
export type GlossaryGroup = { id: string; title: string; terms: GlossaryTerm[] }

export const glossary: GlossaryGroup[] = [
  {
    "id": "plan",
    "title": "Plan, regulering og eiendom",
    "terms": [
      {
        "term": "Arealanalyse",
        "definition": "Arealanalyse er en faglig vurdering av utviklingspotensialet til en eiendom, basert på planstatus, terreng, tekniske forhold og hensynssoner."
      },
      {
        "term": "Arealformål",
        "definition": "Arealformål angir hvilken bruk et område er avsatt til i kommuneplan eller reguleringsplan, for eksempel bolig, næring eller grønnstruktur."
      },
      {
        "term": "Arealplanlegging",
        "definition": "Arealplanlegging er offentlig styring av hvordan arealer skal brukes og utvikles, basert på plan- og bygningsloven."
      },
      {
        "term": "Arealstrategi",
        "definition": "Arealstrategi er en plan for hvordan en eiendom kan utvikles innenfor juridiske og tekniske rammer."
      },
      {
        "term": "Blågrønn struktur",
        "definition": "Blågrønn struktur er løsninger som kombinerer vannhåndtering og grøntarealer for å håndtere overvann og forbedre miljøkvalitet."
      },
      {
        "term": "BRA (Bruksareal)",
        "definition": "BRA er summen av alt bruksareal innenfor ytterveggene i bygningen."
      },
      {
        "term": "BYA (Bebygd areal)",
        "definition": "BYA er arealet av bygninger og konstruksjoner målt på bakkenivå, inkludert overbygde arealer."
      },
      {
        "term": "Detaljregulering",
        "definition": "Detaljregulering er en reguleringsplan som fastsetter konkrete rammer for utbygging av et avgrenset område."
      },
      {
        "term": "Dispensasjon",
        "definition": "Dispensasjon er et unntak fra gjeldende plan eller regelverk, gitt etter en konkret vurdering."
      },
      {
        "term": "Eiendomsutvikling",
        "definition": "Eiendomsutvikling er prosessen fra idé til ferdig prosjekt, inkludert planlegging, regulering, prosjektering og realisering."
      },
      {
        "term": "Flomvei",
        "definition": "Flomvei er planlagt trase for vann ved ekstremnedbør, slik at skade på bygninger og infrastruktur reduseres."
      },
      {
        "term": "GIS (Geografiske informasjonssystemer)",
        "definition": "GIS er digitale systemer for analyse og visualisering av geografiske data."
      },
      {
        "term": "Hensynssone",
        "definition": "Hensynssone er et område med særskilte hensyn, for eksempel støy, flom eller kulturmiljø."
      },
      {
        "term": "Kommuneplanens arealdel",
        "definition": "Kommuneplanens arealdel er kommunens overordnede plan for arealbruk."
      },
      {
        "term": "Landskapsanalyse",
        "definition": "Landskapsanalyse vurderer terreng, vegetasjon, siktlinjer og landskapskarakter."
      },
      {
        "term": "Landskapsarkitektur",
        "definition": "Landskapsarkitektur er planlegging og utforming av uterom, landskap og grøntstrukturer."
      },
      {
        "term": "LNFR-område",
        "definition": "LNFR står for landbruk, natur, friluftsliv og reindrift, og har normalt strenge byggebegrensninger."
      },
      {
        "term": "Planbeskrivelse",
        "definition": "Planbeskrivelse forklarer formål, virkninger og konsekvenser av en reguleringsplan."
      },
      {
        "term": "Planbestemmelser",
        "definition": "Planbestemmelser er juridisk bindende regler som styrer bruk og utforming av et regulert område."
      },
      {
        "term": "Plankart",
        "definition": "Plankart er den juridisk bindende kartdelen av reguleringsplanen."
      },
      {
        "term": "Planprosess",
        "definition": "Planprosess er stegene fra oppstart til politisk vedtak av plan."
      },
      {
        "term": "Reguleringsplan",
        "definition": "Reguleringsplan fastsetter detaljert arealbruk og rammer for utbygging."
      },
      {
        "term": "ROS-analyse",
        "definition": "ROS-analyse vurderer risiko og sårbarhet knyttet til naturfare, tekniske forhold og samfunnssikkerhet."
      },
      {
        "term": "Terrenganalyse",
        "definition": "Terrenganalyse er vurdering av terrengform, høyder, stigning og massebalanse."
      },
      {
        "term": "Utnyttelsesgrad",
        "definition": "Utnyttelsesgrad viser hvor mye av en tomt som kan bebygges, ofte uttrykt i BYA eller BRA."
      },
      {
        "term": "Volumstudie",
        "definition": "Volumstudie er en tidlig visualisering av mulig bygningsvolum innenfor planrammer."
      }
    ]
  },
  {
    "id": "digital",
    "title": "KI og digital analyse",
    "terms": [
      {
        "term": "AI-basert arealanalyse",
        "definition": "AI-basert arealanalyse er bruk av kunstig intelligens for å analysere planstatus, terreng, restriksjoner og utviklingspotensial i tidlig fase."
      },
      {
        "term": "AI-støttet planlegging",
        "definition": "AI-støttet planlegging er bruk av kunstig intelligens som beslutningsstøtte i arealplanlegging og reguleringsarbeid, kombinert med faglig vurdering."
      },
      {
        "term": "AI i eiendomsutvikling",
        "definition": "AI i eiendomsutvikling brukes til tidligfase analyser, volumstudier, scenarioevaluering og risikovurdering."
      },
      {
        "term": "AI-visualisering",
        "definition": "AI-visualisering er bruk av kunstig intelligens til å generere, forbedre eller analysere 3D-modeller, volumstudier og visuelle konsekvensbilder."
      },
      {
        "term": "Beslutningsstøtte (AI)",
        "definition": "AI-basert beslutningsstøtte gir raske analyser og alternative scenarier som støtte for faglige valg i planprosesser."
      },
      {
        "term": "Digital plananalyse",
        "definition": "Digital plananalyse er bruk av digitale verktøy (GIS, 3D, AI) for å tolke planverk, terreng og tekniske forhold."
      },
      {
        "term": "Generativ AI",
        "definition": "Generativ AI er kunstig intelligens som kan produsere tekst, bilder og modeller, brukt som støtte i analyse og visualisering."
      },
      {
        "term": "Maskinlæring",
        "definition": "Maskinlæring er en form for AI der systemer lærer mønstre i data og forbedrer analyser over tid."
      },
      {
        "term": "Prediktiv analyse",
        "definition": "Prediktiv analyse bruker historiske data og AI for å vurdere sannsynlige utfall i plan- og utviklingsprosjekter."
      },
      {
        "term": "Scenarioanalyse",
        "definition": "Scenarioanalyse er vurdering av alternative utviklingsmuligheter basert på ulike forutsetninger, ofte støttet av AI og 3D-modeller."
      },
      {
        "term": "Tidligfase-analyse",
        "definition": "Tidligfase-analyse er en overordnet vurdering av muligheter og begrensninger før valg av planstrategi."
      },
      {
        "term": "3D-basert planvurdering",
        "definition": "3D-basert planvurdering er analyse av regulerings- og utbyggingsmuligheter ved bruk av tredimensjonale modeller."
      },
      {
        "term": "Datadrevet planlegging",
        "definition": "Datadrevet planlegging er bruk av strukturerte data, GIS og AI som grunnlag for planfaglige beslutninger."
      },
      {
        "term": "Kvalitetssikring med AI",
        "definition": "Kvalitetssikring med AI innebærer bruk av AI til å avdekke avvik, konflikter eller mangler i planmateriale."
      }
    ]
  }
]
