"use client"

import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"

const portal = process.env.NEXT_PUBLIC_STJERNE_PORTAL_ORIGIN || "https://portalen.stjernestudio.no"

/**
 * Statistikk, without cookies and without anything stored in the browser: Vercel Web Analytics, and Stjerne Studio's
 * b.js for Varmekart and Hvor i Norge in Stjerne Portalen (no IP kept; b.js sends nothing when the browser asks not
 * to be tracked). Varmekart shows the page inside the portal with ?stjerne-varmekart: b.js then only draws the map
 * and sends nothing, and Vercel drops those views, so the studio's own looks don't count as visits.
 */
export function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={(event) => (event.url.includes("stjerne-varmekart") ? null : event)} />
      {process.env.NODE_ENV === "production" ? (
        <Script src={`${portal}/stjerne/b.js`} strategy="afterInteractive" data-consent="granted" />
      ) : null}
    </>
  )
}
