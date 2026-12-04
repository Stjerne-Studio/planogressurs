import { useSyncExternalStore } from "react"

/**
 * The visitor's choice about statistikk, kept in the browser. Vercel Web Analytics counts page views without it;
 * Stjerne Studio's clicks, read depth and place (components/site-analytics.tsx) need "analytics".
 */
export const COOKIE_NOTICE_KEY = "cookie-notice"
export const COOKIE_CONSENT_EVENT = "por-cookie-consent"

export type CookieConsent = "necessary" | "analytics"

/** Null until the visitor has chosen. "dismissed" from the old notice, which offered no choice, counts as none. */
export function readCookieConsent(): CookieConsent | null {
  try {
    const value = window.localStorage.getItem(COOKIE_NOTICE_KEY)
    return value === "necessary" || value === "analytics" ? value : null
  } catch {
    return null
  }
}

export function writeCookieConsent(value: CookieConsent) {
  try {
    window.localStorage.setItem(COOKIE_NOTICE_KEY, value)
  } catch {
    // The choice still applies for this visit when storage is blocked.
  }
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT))
}

function subscribe(onChange: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

/** The choice, or undefined while it can't be known yet (on the server and while hydrating). */
export function useCookieConsent(): CookieConsent | null | undefined {
  return useSyncExternalStore(subscribe, readCookieConsent, () => undefined)
}
