"use client"

import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { useEffect, useSyncExternalStore } from "react"

import { useCookieConsent } from "@/lib/cookie-consent"

const portal = process.env.NEXT_PUBLIC_STJERNE_PORTAL_ORIGIN || "https://portalen.stjernestudio.no"

declare global {
  interface Window {
    stjerne?: { ok?: () => void; off?: () => void }
  }
}

const never = () => () => {}
const inVarmekart = () => window.parent !== window && new URLSearchParams(window.location.search).has("stjerne-varmekart")

/**
 * Statistikk. Vercel Web Analytics counts page views without cookies or anything stored in the browser. Stjerne
 * Studio's b.js (Varmekart and Hvor i Norge in Stjerne Portalen: clicks, read depth, place; no IP kept) loads only
 * after "Godta statistikk", and withdrawing stops it at once; it also sends nothing with GPC or Do Not Track.
 * Varmekart shows the page inside the portal with ?stjerne-varmekart: b.js then only draws the map and sends
 * nothing, and Vercel drops those views, so the studio's own looks don't count as visits.
 */
export function SiteAnalytics() {
  const allowed = useCookieConsent() === "analytics"
  const heatmap = useSyncExternalStore(never, inVarmekart, () => false)

  useEffect(() => {
    if (allowed) window.stjerne?.ok?.()
    else window.stjerne?.off?.()
  }, [allowed])

  return (
    <>
      <Analytics beforeSend={(event) => (event.url.includes("stjerne-varmekart") ? null : event)} />
      {process.env.NODE_ENV === "production" && (allowed || heatmap) ? (
        <Script
          src={`${portal}/stjerne/b.js`}
          strategy="afterInteractive"
          data-consent={allowed && !heatmap ? "granted" : undefined}
        />
      ) : null}
    </>
  )
}
