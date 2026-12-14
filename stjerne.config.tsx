import type { Config, Field } from "@puckeditor/core"
import type { ReactNode } from "react"
import { imageField, linkField } from "@stjerne/editor/fields"
import type { PuckData } from "@stjerne/editor/protocol"
import { cleanSiteSettings, type SiteSettingsProps } from "@stjerne/editor/site"
import { SiteProvider } from "@stjerne/editor/site-context"
import { siteRootResolveData, siteSettingsFields } from "@stjerne/editor/site-fields"
import type { StjernePage } from "@stjerne/editor/types"

import { FaqPageView } from "@/components/faq-page"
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
import {
  cleanFaqPage,
  faqFromPage,
  faqPageDefaults,
  featuredFaqs,
  MAX_FAQ_GROUPS,
  MAX_FAQ_PER_GROUP,
  type Faq,
  type FaqPageProps,
} from "@/lib/content/faq"
import { siteDefaults } from "@/lib/site"

/**
 * What Plan og Ressurs may change in Stjerne Editor (Stjerne Portalen → Editor). Read by the editor
 * (app/stjerne-editor) and by the front page to render what is published.
 *
 * - The page's own fields (shown when no section is selected) are the site settings: the name in the header, menu
 *   links, footer text, the title and description in Google, and Bedriftsinfo, used by the header, footer, the
 *   contact sections and Google's data.
 * - The front page's seven sections are fixed: they can be moved, not removed or copied. Their texts and the two
 *   big pictures (Toppen, Kontakt) are the customer's; drawings and the design stay in code.
 * - Ofte stilte spørsmål is a page of its own, /faq (faqConfig): groups of questions, each marked or not for the
 *   front page. The front page's Spørsmål og svar shows the marked ones (FrontPageMetadata), and /llms.txt and
 *   Google's FAQPage data follow what is published there.
 * - The services and projects have pages of their own, so they stay in code (lib/content), as do the other pages.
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

/** What the front page hands its blocks (app/(site)/page.tsx): the questions marked for it on /faq. */
export type FrontPageMetadata = { featuredFaqs?: Faq[] }

/**
 * A block's props with today's values for any field the published page doesn't have yet (it was published before
 * the field existed), so it looks as before until the customer changes it.
 */
function withDefaults<T extends object>(props: Partial<T>, defaults: T): T {
  const filled: Record<string, unknown> = { ...(defaults as Record<string, unknown>) }
  for (const [key, value] of Object.entries(props)) if (value !== undefined) filled[key] = value
  return filled as T
}

/** In the editor, the header and footer around the page, with the site settings' defaults. */
function EditorChrome({ children }: { children?: ReactNode }) {
  return (
    <SiteProvider settings={cleanSiteSettings({ props: {} }, siteDefaults)}>
      <SiteHeader />
      <main id="innhold">{children}</main>
      <SiteFooter />
    </SiteProvider>
  )
}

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
        image: imageField("Bilde (stort, liggende)"),
        alt: { type: "text", label: "Hva bildet viser (for skjermlesere)" },
        place: { type: "text", label: "Sted under bildet (f.eks. Henrik Ibsens Gate · Kongsberg)" },
        caption: { type: "text", label: "Tekst til høyre under bildet (tom skjuler linjen når sted også er tomt)" },
      },
      defaultProps: heroDefaults,
      resolveData: (data) => ({ ...data, props: withDefaults(data.props, heroDefaults) }),
      render: ({ puck, id: _id, ...props }) => <HeroSection editing={puck?.isEditing} {...withDefaults(props, heroDefaults)} />,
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
      label: "Spørsmål og svar (spørsmålene velges med «Vis på forsiden» på siden Ofte stilte spørsmål)",
      ...fixed,
      fields: { eyebrow, heading, linkLabel: { type: "text", label: "Lenketekst (tom skjuler lenken)" } },
      defaultProps: faqDefaults,
      // On the site the front page hands over the questions marked on the published /faq. The editor has no such
      // data, so it shows today's marked questions.
      render: ({ puck, id: _id, ...props }) => (
        <FaqSection {...props} items={(puck?.metadata as FrontPageMetadata | undefined)?.featuredFaqs ?? featuredFaqs(faqFromPage(null))} />
      ),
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
        image: imageField("Bilde bak teksten (vises mørkt)"),
        alt: { type: "text", label: "Hva bildet viser (for skjermlesere)" },
      },
      defaultProps: contactDefaults,
      resolveData: (data) => ({ ...data, props: withDefaults(data.props, contactDefaults) }),
      render: ({ puck: _puck, id: _id, ...props }) => <ContactSection {...withDefaults(props, contactDefaults)} />,
    },
  },
}

/**
 * The page /faq: one fixed block with every question, in groups. A question marked "Vis på forsiden" also shows on
 * the front page. Rendered by app/(site)/faq/page.tsx with this config.
 */
export const faqConfig: Config<{ Sporsmal: FaqPageProps }> = {
  root: {
    // No page fields: the site settings are the front page's.
    fields: {},
    render: ({ children, puck }) => (puck?.isEditing ? <EditorChrome>{children}</EditorChrome> : <>{children}</>),
  },
  categories: { faste: { title: "Faste deler", components: ["Sporsmal"], visible: false } },
  components: {
    Sporsmal: {
      label: "Ofte stilte spørsmål (vises også for Google og KI-søk)",
      permissions: { delete: false, duplicate: false, drag: false },
      fields: {
        eyebrow,
        heading: { type: "textarea", label: "Overskrift" },
        intro: { type: "textarea", label: "Innledning" },
        linkLabel: { type: "text", label: "Lenke til kontaktsiden, tekst (tom skjuler lenken)" },
        groups: {
          type: "array",
          label: `Temaer (opptil ${MAX_FAQ_GROUPS})`,
          arrayFields: {
            title: { type: "text", label: "Tema" },
            items: {
              type: "array",
              label: `Spørsmål (opptil ${MAX_FAQ_PER_GROUP})`,
              arrayFields: {
                question: { type: "text", label: "Spørsmål" },
                answer: { type: "textarea", label: "Svar (tom linje gir nytt avsnitt)" },
                featured: {
                  type: "radio",
                  label: "Vis på forsiden",
                  options: [
                    { label: "Ja", value: true },
                    { label: "Nei", value: false },
                  ],
                },
              },
              defaultItemProps: { question: "Nytt spørsmål?", answer: "", featured: false },
              getItemSummary: (item) => `${item.featured ? "★ " : ""}${item.question || "Spørsmål"}`,
              max: MAX_FAQ_PER_GROUP,
            },
          },
          defaultItemProps: { title: "Nytt tema", items: [] },
          getItemSummary: (group) => `${group.title || "Tema"} (${group.items?.length ?? 0})`,
          max: MAX_FAQ_GROUPS,
        },
      },
      defaultProps: faqPageDefaults,
      // Cleaned here, on the server for the published page, so only safe values reach the browser.
      render: ({ puck: _puck, id: _id, ...props }) => <FaqPageView {...cleanFaqPage(props)} />,
    },
  },
}

/** Today's questions as the page /faq: the first draft in the editor, and what /faq shows until it is published. */
export function faqPageSeed(): PuckData {
  return { root: { props: {} }, content: [{ type: "Sporsmal", props: { id: "sporsmal", ...faqPageDefaults } }] }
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

export const stjernePages: StjernePage[] = [
  { path: "/", title: "Forside", seed: frontPageSeed },
  { path: "/faq", title: "Ofte stilte spørsmål", seed: faqPageSeed, config: faqConfig },
]
