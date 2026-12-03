import { emptySiteSettings, type SiteSettingsProps } from "@stjerne/editor/site"

import { firm, nav } from "@/lib/content/firm"

/** The description in Google and on shared links until the customer changes it in Stjerne Editor. */
export const siteDescription =
  "Plan og Ressurs AS er et rådgivningskontor for areal og landskap. Vi arbeider med arealplanlegging, landskapsarkitektur og eiendomsutvikling, fra idé til vedtak."

/**
 * Site settings and Bedriftsinfo before anything is published in Stjerne Editor: what the site showed in code
 * (lib/content/firm.ts). The customer changes them on the front page's own fields; components read the published
 * ones through useSite() (@stjerne/editor/site-context), and components/site-chrome.tsx provides them.
 *
 * Left in code on purpose: the org. number and the legal pages, the leader's and the invoice e-mail, where the
 * contact form sends (lib/contact-inquiry.ts) and the texts in llms.txt and the confirmation e-mail.
 */
export const siteDefaults: SiteSettingsProps = {
  ...emptySiteSettings(),
  brandName: firm.shortName,
  nav: nav.map((item) => ({ label: item.label, href: item.href })),
  footerText: "Arealplanlegging, landskapsarkitektur og eiendomsutvikling.",
  seoTitle: "Plan og Ressurs AS — arealplanlegging og landskapsarkitektur",
  seoDescription: siteDescription,
  business: {
    name: firm.name,
    address: `${firm.street} (${firm.place})`,
    postalCode: firm.postalCode,
    place: firm.city,
    phone: firm.phone,
    email: firm.email,
    hours: [{ days: "Man–fre", time: "08–16" }],
    socials: [{ label: "LinkedIn", href: firm.leader.linkedin }],
  },
}

/** Opening hours as the site writes them: "Man–fre 08–16", one row per line. */
export function hoursText(row: { days: string; time: string }) {
  return [row.days, row.time].filter(Boolean).join(" ")
}
