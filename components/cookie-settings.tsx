"use client"

import { useCookieConsent, writeCookieConsent, type CookieConsent } from "@/lib/cookie-consent"
import { cn } from "@/lib/utils"

const options: { value: CookieConsent; label: string; text: string }[] = [
  {
    value: "necessary",
    label: "Bare nødvendig",
    text: "Bare sidevisninger telles, uten informasjonskapsler. Vi husker dette valget i nettleseren din.",
  },
  {
    value: "analytics",
    label: "Godta statistikk",
    text: "Stjerne Studio måler også klikk, hvor langt ned du leser og omtrentlig sted, uten informasjonskapsler.",
  },
]

/** On Informasjonskapsler: the choice from the cookie notice, to change or withdraw at any time. */
export function CookieSettings() {
  const choice = useCookieConsent()

  return (
    <div className="border border-foreground/15 p-4 sm:p-5">
      <p className="text-sm font-medium text-foreground">Ditt valg</p>
      <p className="mt-2 text-sm">
        {choice === undefined && "Leser lagret valg."}
        {choice === null && "Du har ikke tatt et valg ennå. Klikk og lesedybde måles ikke før du godtar statistikk."}
        {choice === "necessary" && "Bare nødvendig er valgt. Klikk og lesedybde måles ikke."}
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
