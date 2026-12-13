import { useSyncExternalStore } from "react"

export const COOKIE_NOTICE_KEY = "cookie-notice"
const CHANGE = "cookie-choice"
const MAX_AGE = 180 * 24 * 60 * 60 * 1000
export type CookieConsent = "necessary" | "analytics"
let temporary: string | undefined

function rawChoice() {
  if (temporary !== undefined) return temporary
  try {
    return window.localStorage.getItem(COOKIE_NOTICE_KEY)
  } catch {
    return null
  }
}

// A new version requires a fresh choice because the description of analytics changed.
function decode(raw: string | null): CookieConsent | null {
  if (!raw) return null
  try {
    const { version, choice, at } = JSON.parse(raw)
    const age = Date.now() - at
    if (version !== 2 || !Number.isSafeInteger(at) || age < 0 || age >= MAX_AGE) return null
    return choice === "analytics" || choice === "necessary" ? choice : null
  } catch {
    return null
  }
}

export function readCookieConsent() {
  return decode(rawChoice())
}

export function writeCookieConsent(choice: CookieConsent) {
  const value = JSON.stringify({ version: 2, choice, at: Date.now() })
  temporary = value
  try {
    // Remove an old opt-in first, even if the new choice cannot be persisted.
    window.localStorage.removeItem(COOKIE_NOTICE_KEY)
    window.localStorage.setItem(COOKIE_NOTICE_KEY, value)
    temporary = undefined
  } catch {
    // Storage may be blocked. Keep the choice for this page session.
  }
  window.dispatchEvent(new Event(CHANGE))
}

function subscribe(update: () => void) {
  let timer: number
  function sync() {
    window.clearTimeout(timer)
    const raw = rawChoice()
    if (raw && decode(raw)) {
      const remaining = JSON.parse(raw).at + MAX_AGE - Date.now()
      timer = window.setTimeout(sync, Math.min(remaining + 1, 2_000_000_000))
    }
    update()
  }
  function changed(event: StorageEvent) {
    if (event.key === COOKIE_NOTICE_KEY || event.key === null) {
      temporary = undefined
      sync()
    }
  }
  sync()
  window.addEventListener(CHANGE, sync)
  window.addEventListener("storage", changed)
  window.addEventListener("pageshow", sync)
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener(CHANGE, sync)
    window.removeEventListener("storage", changed)
    window.removeEventListener("pageshow", sync)
  }
}

export function useCookieConsent(): CookieConsent | null | undefined {
  return useSyncExternalStore(subscribe, readCookieConsent, () => undefined)
}
