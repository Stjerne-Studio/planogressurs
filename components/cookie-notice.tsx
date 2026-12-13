"use client"

import Link from "next/link"
import { useCookieConsent, writeCookieConsent } from "@/lib/cookie-consent"

export function CookieNotice() {
  const choice = useCookieConsent()
  if (choice !== null) return null

  return (
    <div data-stjerne-ignore data-stjerne-skjul className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-end p-3 sm:p-5">
      <section
        aria-labelledby="cookie-notice-title"
        className="pointer-events-auto max-h-[75dvh] w-full max-w-md overflow-y-auto border border-white/20 bg-ink p-5 text-white shadow-lg"
      >
        <h2 id="cookie-notice-title" className="text-lg font-bold">Vil du dele statistikk?</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/90">
          Med ditt samtykke teller Vercel sidevisninger. Stjerne Studio måler klikk, lesedybde og omtrentlig sted.
          Det hjelper oss å forbedre nettsiden. Skjemaet virker uansett valg. Du kan slå av statistikk nederst på siden.{" "}
          <Link href="/informasjonskapsler" className="font-semibold underline underline-offset-4">Les mer</Link>
        </p>
        <div className="mt-4 grid gap-2 min-[375px]:grid-cols-2">
          {(["necessary", "analytics"] as const).map((value) => (
            <button
              key={value}
              type="button"
              className="min-h-11 cursor-pointer border border-white/70 px-2 text-sm font-semibold hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => writeCookieConsent(value)}
            >
              {value === "necessary" ? "Bare nødvendig" : "Godta statistikk"}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
