"use client"

import { Analytics } from "@vercel/analytics/next"
import { readCookieConsent, useCookieConsent } from "@/lib/cookie-consent"

import Script from "next/script"
import { useEffect, useSyncExternalStore } from "react"

function permitted() {
  return readCookieConsent() === "analytics" && navigator.doNotTrack !== "1" &&
    !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
}

// The provider script can remain loaded after withdrawal. Recheck at dispatch too.
function PageViews() {
  return <Analytics beforeSend={(event) => {
    if (!permitted()) return null
    const url = new URL(event.url, location.origin)
    if (url.searchParams.has("stjerne-varmekart")) return null
    return { ...event, url: url.origin + url.pathname }
  }} />
}

const portal = process.env.NEXT_PUBLIC_STJERNE_PORTAL_ORIGIN || "https://portalen.stjernestudio.no"

declare global {
  interface Window {
    stjerne?: { ok?: () => void; off?: () => void }
  }
}

const never = () => () => {}
const inVarmekart = () => window.parent !== window && new URLSearchParams(window.location.search).has("stjerne-varmekart")

function syncTracking() {
  if (inVarmekart()) return
  if (permitted()) window.stjerne?.ok?.()
  else window.stjerne?.off?.()
}

export function SiteAnalytics() {
  const choice = useCookieConsent()
  const heatmap = useSyncExternalStore(never, inVarmekart, () => false)
  const allowed = choice === "analytics" && !heatmap && permitted()
  useEffect(() => {
    if (allowed) syncTracking()
    else window.stjerne?.off?.()
    return () => window.stjerne?.off?.()
  }, [allowed])

  if (process.env.NODE_ENV !== "production" || (!allowed && !heatmap)) return null
  return (
    <>
      {allowed && <PageViews />}
      {/* The script starts disarmed, even if consent changed while it downloaded. */}
      <Script src={`${portal}/stjerne/b.js`} strategy="afterInteractive" onReady={syncTracking} />
    </>
  )
}
