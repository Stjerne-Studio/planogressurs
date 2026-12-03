"use client"

import { Fragment } from "react"
import { addressLines } from "@stjerne/editor/site"
import { useSite } from "@stjerne/editor/site-context"

import { firm } from "@/lib/content/firm"
import { hoursText } from "@/lib/site"

/**
 * Address, opening hours, phone and e-mail from Bedriftsinfo in Stjerne Editor. The leader's and the invoice
 * e-mail stay in code (lib/content/firm.ts).
 */

function Phone() {
  const { business } = useSite()
  if (!business.tel) return <>{business.phone}</>
  return (
    <a className="underline-offset-4 hover:underline" href={business.tel}>
      {business.phone}
    </a>
  )
}

function Email({ address }: { address: string }) {
  return (
    <a className="underline-offset-4 hover:underline" href={`mailto:${address}`}>
      {address}
    </a>
  )
}

/** Kontakt: where to find the firm and how to reach it. */
export function ContactPageDetails() {
  const { business } = useSite()
  const visit = [...addressLines(business), ...business.hours.map(hoursText)]
  return (
    <dl className="mt-8 space-y-5 text-sm">
      {visit.length ? (
        <div>
          <dt className="text-muted-foreground">Besøk og post</dt>
          <dd className="mt-1">
            {visit.map((line, index) => (
              <Fragment key={index}>
                {index > 0 ? <br /> : null}
                {line}
              </Fragment>
            ))}
          </dd>
        </div>
      ) : null}
      {business.phone ? (
        <div>
          <dt className="text-muted-foreground">Telefon</dt>
          <dd className="mt-1">
            <Phone />
          </dd>
        </div>
      ) : null}
      <div>
        <dt className="text-muted-foreground">E-post</dt>
        <dd className="mt-1 space-y-1">
          {business.email ? (
            <p>
              Generelt: <Email address={business.email} />
            </p>
          ) : null}
          <p>
            Daglig leder: <Email address={firm.leaderEmail} />
          </p>
          <p>
            Faktura: <Email address={firm.invoiceEmail} />
          </p>
        </dd>
      </div>
    </dl>
  )
}

/** The front page's contact section: phone, e-mail and opening hours. */
export function ContactFacts() {
  const { business } = useSite()
  return (
    <dl className="space-y-4 text-sm">
      {business.phone ? (
        <div>
          <dt className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">Telefon</dt>
          <dd className="mt-1">
            <Phone />
          </dd>
        </div>
      ) : null}
      {business.email ? (
        <div>
          <dt className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">E-post</dt>
          <dd className="mt-1">
            <Email address={business.email} />
          </dd>
        </div>
      ) : null}
      {business.hours.length ? (
        <div>
          <dt className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">Åpningstid</dt>
          <dd className="mt-1">
            {business.hours.map((row, index) => (
              <Fragment key={index}>
                {index > 0 ? <br /> : null}
                {hoursText(row)}
              </Fragment>
            ))}
          </dd>
        </div>
      ) : null}
    </dl>
  )
}
