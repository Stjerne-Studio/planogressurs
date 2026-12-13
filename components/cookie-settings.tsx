"use client"

import { useCookieConsent, writeCookieConsent, type CookieConsent } from "@/lib/cookie-consent"
import { cn } from "@/lib/utils"

const options: { value: CookieConsent; label: string; text: string }[] = [
  {
    value: "necessary",
    label: "Bare nødvendig",
    text: "Skjema og sikkerhet virker som vanlig. Ingen valgfri statistikk.",
  },
  {
    value: "analytics",
    label: "Godta statistikk",
    text: "Vercel teller sidevisninger. Stjerne Studio måler klikk, lesedybde og omtrentlig sted.",
  },
]

/** On Informasjonskapsler: the choice from the cookie notice, to change or withdraw at any time. */
export function CookieSettings() {
  const choice = useCookieConsent()

  return (
    <div data-stjerne-ignore className="border border-foreground/15 p-4 sm:p-5">
      <p className="text-sm font-medium text-foreground">Ditt valg</p>
      <p role="status" className="mt-2 text-sm">
        {choice === undefined && "Leser lagret valg."}
        {choice === null && "Du har ikke tatt et valg ennå. Statistikk er av."}
        {choice === "necessary" && "Bare nødvendig er valgt. Statistikk er av."}
        {choice === "analytics" && "Statistikk er godtatt. Du kan trekke samtykket tilbake her."}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const selected = choice === option.value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => writeCookieConsent(option.value)}
              className={cn(
                "border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime",
                selected ? "border-foreground bg-background" : "border-foreground/15 hover:border-foreground/40"
              )}
            >
              <span className="block text-sm font-medium text-foreground">{option.label}</span>
              <span className="mt-1 block text-sm leading-relaxed">{option.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function WithdrawStatistics() {
  const choice = useCookieConsent()
  if (choice !== "analytics") return null
  return (
    <button data-stjerne-ignore type="button" className="cursor-pointer underline underline-offset-4" onClick={() => writeCookieConsent("necessary")}>
      Slå av statistikk
    </button>
  )
}
