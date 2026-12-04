"use client"

import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { useCookieConsent, writeCookieConsent } from "@/lib/cookie-consent"
import { cn } from "@/lib/utils"

export function CookieNotice() {
  const choice = useCookieConsent()

  if (choice !== null) return null

  return (
    // data-stjerne-skjul: hidden when Stjerne Portalen's Varmekart shows the page.
    <div data-stjerne-skjul className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-end p-4 md:p-5">
      <div
        role="region"
        aria-labelledby="cookie-notice-title"
        className="pointer-events-auto w-full max-w-md border border-white/20 bg-ink p-5 text-white shadow-lg"
      >
        <p id="cookie-notice-title" className="text-sm font-medium">
          Informasjonskapsler
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          Vi bruker ikke statistikk- eller markedsføringscookies. Klikk og hvor langt ned du leser måles bare hvis du
          godtar statistikk.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className={cn(buttonVariants({ variant: "outline" }), "flex-1 border-white/35 text-white hover:bg-white/10 hover:text-white")}
            onClick={() => writeCookieConsent("necessary")}
          >
            Bare nødvendig
          </button>
          <button
            type="button"
            className={cn(buttonVariants(), "flex-1 bg-white text-ink hover:bg-white/90")}
            onClick={() => writeCookieConsent("analytics")}
          >
            Godta statistikk
          </button>
        </div>
        <Link
          href="/informasjonskapsler"
          className="mt-4 inline-block text-xs font-semibold tracking-[0.14em] text-white uppercase underline decoration-lime-on-dark decoration-2 underline-offset-4"
        >
          Les mer
        </Link>
      </div>
    </div>
  )
}
