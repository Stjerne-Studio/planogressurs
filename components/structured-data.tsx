import { jsonLdScript, localBusinessJsonLd, type SiteSettings } from "@stjerne/editor/site"

import { BreadcrumbData } from "@/components/breadcrumb-data"
import { firm } from "@/lib/content/firm"
import { services } from "@/lib/content/services"
import { pageLabels } from "@/lib/pages"

const plainOrgNumber = firm.orgNumber.replace(/\s/g, "")

/**
 * schema.org for search engines and AI answers. Name, address, phone, e-mail, opening hours, social links and the
 * description come from Bedriftsinfo and the site settings in Stjerne Editor; what the customer doesn't edit
 * (org. number, founder, services, public registers) is added here. sameAs points at public registers that
 * confirm who the firm is. The leader's LinkedIn belongs to the founder, not the firm.
 */
export function StructuredData({ settings }: { settings: SiteSettings }) {
  const fromEditor = localBusinessJsonLd(settings, { type: "ProfessionalService", url: firm.url }) ?? {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.business.name,
    url: firm.url,
  }
  const socials = settings.business.socials.map((link) => link.href).filter((href) => href !== firm.leader.linkedin)
  const business = {
    ...fromEditor,
    "@id": `${firm.url}/#firma`,
    logo: `${firm.url}${firm.logo.src}`,
    image: `${firm.url}/media/hero-gluggelokka.jpg`,
    foundingDate: firm.foundedDate,
    geo: { "@type": "GeoCoordinates", latitude: firm.map.lat, longitude: firm.map.lng },
    identifier: { "@type": "PropertyValue", propertyID: "Organisasjonsnummer", value: plainOrgNumber },
    areaServed: "NO",
    inLanguage: "nb-NO",
    knowsAbout: services.flatMap((service) => [service.title, ...service.offers]),
    founder: {
      "@type": "Person",
      name: firm.leader.name,
      jobTitle: firm.leader.title,
      sameAs: [firm.leader.linkedin],
    },
    sameAs: [
      `https://virksomhet.brreg.no/nb/oppslag/enheter/${plainOrgNumber}`,
      `https://sgregister.dibk.no/enterprises/${plainOrgNumber}`,
      ...socials,
    ],
  }
  // The site itself: Google shows this name above the result, and assistants tie the site to the firm.
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${firm.url}/#nettsted`,
    url: firm.url,
    name: settings.business.name || firm.name,
    alternateName: firm.shortName,
    inLanguage: "nb-NO",
    publisher: { "@id": `${firm.url}/#firma` },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(website) }} />
      <BreadcrumbData labels={pageLabels()} home={firm.url} />
    </>
  )
}
