import type { ReactNode } from "react"

import { firm } from "@/lib/content/firm"
import { MAX_FACTS, proofDefaults, type ProofProps } from "@/lib/home-content"
import { cn } from "@/lib/utils"

// One drawing per fact, in order; the third shows the year the firm was founded.
const marks: ReactNode[] = [
  <LandscapeMark key="landscape" />,
  <p key="sak10" className="text-sm tracking-[0.14em] uppercase">SAK10</p>,
  <p key="founded" className="font-display text-5xl leading-none tracking-tight text-lime">{firm.founded}</p>,
  <PlaceMark key="place" />,
]

/** Forankring on the front page. The texts come from Stjerne Editor; the drawings stay in code. */
export function ProofStrip({ eyebrow, facts }: ProofProps = proofDefaults) {
  // Each text keeps its own drawing, also when one in between is left empty.
  const shown = facts.slice(0, MAX_FACTS).map((fact, index) => ({ ...fact, index })).filter((fact) => fact.title || fact.text)
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 pt-12">
        {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">{eyebrow}</p> : null}
      </div>
      <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((fact) => (
          <li
            key={fact.index}
            className="reveal border-b border-white/15 px-6 py-8 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-r lg:border-b-0 lg:last:border-r-0"
          >
            <div className="flex h-16 items-end text-white">{marks[fact.index]}</div>
            <p className="mt-6 text-2xl tracking-tight">{fact.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{fact.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Mark({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("h-14 w-14", className)} aria-hidden="true">
      {children}
    </svg>
  )
}

function LandscapeMark() {
  return (
    <Mark>
      <path d="M4 48h56" stroke="currentColor" strokeWidth="1.25" />
      <path d="M10 48c4-14 8-18 14-18s8 10 14 10 8-16 18-22" stroke="currentColor" strokeWidth="1.25" />
      <path d="M34 48V30h14v18" stroke="currentColor" strokeWidth="1.25" />
      <path d="M34 30l7-8 7 8" stroke="currentColor" strokeWidth="1.25" />
    </Mark>
  )
}

function PlaceMark() {
  return (
    <Mark>
      <path d="M12 28 32 12l20 16v24H12z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M26 52V36h12v16" stroke="currentColor" strokeWidth="1.25" />
      <path d="M22 28h20" stroke="currentColor" strokeWidth="1.25" />
    </Mark>
  )
}
