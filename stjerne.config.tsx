import type { Config, Field } from "@puckeditor/core"
import { linkField } from "@stjerne/editor/fields"
import type { PuckData } from "@stjerne/editor/protocol"
import { cleanSiteSettings, type SiteSettingsProps } from "@stjerne/editor/site"
import { SiteProvider } from "@stjerne/editor/site-context"
import { siteRootResolveData, siteSettingsFields } from "@stjerne/editor/site-fields"
import type { StjernePage } from "@stjerne/editor/types"

import { ContactSection, FaqSection, HeroSection, MethodSection, OfficeSection, ProjectsSection } from "@/components/home-sections"
import { ProofStrip } from "@/components/proof-strip"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import {
  contactDefaults,
  faqDefaults,
  heroDefaults,
  MAX_FACTS,
  MAX_POINTS,
  MAX_STEPS,
  methodDefaults,
  officeDefaults,
  proofDefaults,
  projectsDefaults,
  type ContactProps,
  type FaqProps,
  type HeroProps,
  type MethodProps,
  type OfficeProps,
  type ProjectsProps,
  type ProofProps,
} from "@/lib/home-content"
import { siteDefaults } from "@/lib/site"

/**
 * What Plan og Ressurs may change in Stjerne Editor (Stjerne Portalen → Editor). Read by the editor
 * (app/stjerne-editor) and by the front page to render what is published.
 *
 * - The page's own fields (shown when no section is selected) are the site settings: the name in the header, menu
 *   links, footer text, the title and description in Google, and Bedriftsinfo, used by the header, footer, the
 *   contact sections and Google's data.
 * - The front page's seven sections are fixed: they can be moved, not removed or copied. Their texts are the
 *   customer's; pictures, drawings and the design stay in code.
 * - The services, projects and questions have pages of their own, so they stay in code (lib/content).
 * - The other pages are still in code.
 */

type Blocks = {
  Hero: HeroProps
  Kontoret: OfficeProps
  Forankring: ProofProps
  Prosjekter: ProjectsProps
  Metode: MethodProps
  Sporsmal: FaqProps
  Kontakt: ContactProps
}

/** The site settings Plan og Ressurs uses: all but the tagline under the name, which the header doesn't have. */
type RootProps = Omit<SiteSettingsProps, "brandTagline">

const { brandTagline: _tagline, ...rootFields } = siteSettingsFields()
const { brandTagline: _taglineDefault, ...rootDefaults } = siteDefaults

const fixed = { permissions: { delete: false, duplicate: false } } as const

const eyebrow = { type: "text", label: "Liten tekst over" } as const
const heading = { type: "textarea", label: "Overskrift" } as const

function stepsField(label: string, max: number, itemLabel: string): Field<{ title: string; text: string }[]> {
  return {
    type: "array",
    label,
    arrayFields: { title: { type: "text", label: "Tittel" }, text: { type: "textarea", label: "Tekst" } },
    defaultItemProps: { title: itemLabel, text: "" },
    getItemSummary: (item) => item.title || itemLabel,
    max,
  }
}

export const config: Config<Blocks, RootProps> = {
  root: {
    fields: rootFields,
    defaultProps: rootDefaults,
    resolveData: siteRootResolveData(siteDefaults),
    // On the site, components/site-chrome.tsx draws the header and footer. In the editor they are drawn here,
    // inside the settings being edited, so changes to Bedriftsinfo and the menu show while editing.
    render: ({ children, puck, ...props }) => {
      if (!puck?.isEditing) return <>{children}</>
      const settings = cleanSiteSettings({ props }, siteDefaults)
      return (
        <SiteProvider settings={settings}>
          <SiteHeader home />
          <main id="innhold">{children}</main>
          <SiteFooter />
        </SiteProvider>
      )
    },
  },
  categories: {
    // Fixed sections: on the page already, never added again.
    faste: {
      title: "Faste seksjoner",
      components: ["Hero", "Kontoret", "Forankring", "Prosjekter", "Metode", "Sporsmal", "Kontakt"],
      visible: false,
    },
  },
  components: {
    Hero: {
      label: "Toppen",
      ...fixed,
      fields: {
        eyebrow,
        title: { type: "textarea", label: "Overskrift (ny linje med Enter)" },
        text: { type: "textarea", label: "Tekst" },
        primaryLabel: { type: "text", label: "Hovedknapp, tekst (tom skjuler knappen)" },
        primaryHref: linkField("Hovedknapp går til"),
        secondaryLabel: { type: "text", label: "Knapp nr. 2, tekst (tom skjuler knappen)" },
        secondaryHref: linkField("Knapp nr. 2 går til"),
      },
      defaultProps: heroDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <HeroSection {...props} />,
    },
    Kontoret: {
      label: "Kontoret (tjenestene endres av Stjerne Studio)",
      ...fixed,
      fields: { eyebrow, heading, text: { type: "textarea", label: "Tekst" } },
      defaultProps: officeDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <OfficeSection {...props} />,
    },
    Forankring: {
      label: "Forankring",
      ...fixed,
      fields: { eyebrow, facts: stepsField(`Fakta (opptil ${MAX_FACTS}, én per tegning)`, MAX_FACTS, "Nytt faktum") },
      defaultProps: proofDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <ProofStrip {...props} />,
    },
    Prosjekter: {
      label: "Utvalgte prosjekter (prosjektene endres av Stjerne Studio)",
      ...fixed,
      fields: { eyebrow, heading, linkLabel: { type: "text", label: "Lenketekst (tom skjuler lenken)" } },
      defaultProps: projectsDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <ProjectsSection {...props} />,
    },
    Metode: {
      label: "Slik jobber vi",
      ...fixed,
      fields: { eyebrow, heading, steps: stepsField(`Steg (opptil ${MAX_STEPS}, én per tegning)`, MAX_STEPS, "Nytt steg") },
      defaultProps: methodDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <MethodSection {...props} />,
    },
    Sporsmal: {
      label: "Spørsmål og svar (spørsmålene endres av Stjerne Studio)",
      ...fixed,
      fields: { eyebrow, heading, linkLabel: { type: "text", label: "Lenketekst (tom skjuler lenken)" } },
      defaultProps: faqDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <FaqSection {...props} />,
    },
    Kontakt: {
      label: "Kontakt (telefon, e-post og åpningstid: se Bedriftsinfo)",
      ...fixed,
      fields: {
        eyebrow,
        heading,
        text: { type: "textarea", label: "Tekst" },
        points: {
          type: "array",
          label: `Punkter (opptil ${MAX_POINTS})`,
          arrayFields: { text: { type: "text", label: "Punkt" } },
          defaultItemProps: { text: "Nytt punkt" },
          getItemSummary: (item) => item.text || "Punkt",
          max: MAX_POINTS,
        },
        buttonLabel: { type: "text", label: "Knappetekst (tom skjuler knappen)" },
      },
      defaultProps: contactDefaults,
      render: ({ puck: _puck, id: _id, ...props }) => <ContactSection {...props} />,
    },
  },
}

/** Today's front page as blocks: the first draft in the editor, and what the site shows until something is published. */
export function frontPageSeed(): PuckData {
  return {
    root: { props: { ...rootDefaults } },
    content: [
      { type: "Hero", props: { id: "hero", ...heroDefaults } },
      { type: "Kontoret", props: { id: "kontoret", ...officeDefaults } },
      { type: "Forankring", props: { id: "forankring", ...proofDefaults } },
      { type: "Prosjekter", props: { id: "prosjekter", ...projectsDefaults } },
      { type: "Metode", props: { id: "metode", ...methodDefaults } },
      { type: "Sporsmal", props: { id: "sporsmal", ...faqDefaults } },
      { type: "Kontakt", props: { id: "kontakt", ...contactDefaults } },
    ],
  }
}

export const stjernePages: StjernePage[] = [{ path: "/", title: "Forside", seed: frontPageSeed }]
