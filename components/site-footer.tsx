"use client"

import { WithdrawStatistics } from "@/components/cookie-settings"
import { Fragment } from "react"
import Link from "next/link"
import { addressLines } from "@stjerne/editor/site"
import { useSite } from "@stjerne/editor/site-context"

import { LinkedInIcon } from "@/components/linkedin-icon"
import { firm } from "@/lib/content/firm"
import { legalNav } from "@/lib/content/legal"
import { hoursText } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Name, text, address, opening hours, phone, e-mail, social links and the menu come from Bedriftsinfo and the
 * site settings in Stjerne Editor. The org. number line and the legal links stay in code.
 */
export function SiteFooter() {
  const { footerText, nav, business } = useSite()
  const address = addressLines(business)
  return (
    <footer className="border-t-2 border-lime bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl tracking-tight text-white">{business.name || firm.name}</p>
          {footerText ? <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{footerText}</p> : null}
          {business.socials.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("mt-6 inline-flex items-center gap-2 text-xs tracking-[0.16em] text-white uppercase hover:text-white", index > 0 && "ml-6")}
          >
            {/linkedin/i.test(link.href) ? <LinkedInIcon /> : null}
            {link.label}
          </a>
          ))}
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">Kontakt</p>
          <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-white/85">
            {address.length ? (
            <p>
              {address.map((line, index) => (
                <Fragment key={index}>
                  {index > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </p>
            ) : null}
            {business.hours.map((row, index) => (
              <p key={index}>{hoursText(row)}</p>
            ))}
            {business.phone ? (
            <p>
              {business.tel ? (
              <a className="underline-offset-4 hover:underline" href={business.tel}>
                {business.phone}
              </a>
              ) : business.phone}
            </p>
            ) : null}
            {business.email ? (
            <p>
              <a className="underline-offset-4 hover:underline" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </p>
            ) : null}
          </address>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">Sider</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                    {item.label}
                  </a>
                ) : (
                  <Link href={item.href} className="text-white/80 hover:text-white">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href="/fagartikler" className="text-white/80 hover:text-white">
                Fagartikler
              </Link>
            </li>
            <li>
              <Link href="/miniordbok" className="text-white/80 hover:text-white">
                Miniordbok
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-white/80 hover:text-white">
                Ofte stilte spørsmål
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {firm.name} · org.nr. {firm.orgNumber}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/70 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="empty:hidden"><WithdrawStatistics /></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
