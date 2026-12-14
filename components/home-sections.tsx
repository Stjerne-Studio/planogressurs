import Image from "next/image"
import Link from "next/link"
import { safeHref } from "@stjerne/editor/safe-url"

import { ContactFacts } from "@/components/contact-details"
import { FaqList } from "@/components/faq-list"
import { HeroReel } from "@/components/hero-reel"
import { ServiceMark } from "@/components/line-icons"
import { MethodList } from "@/components/method-list"
import { ProjectCardView } from "@/components/project-card"
import { Reveal } from "@/components/reveal"
import { ScaleBar } from "@/components/scale-bar"
import { buttonVariants } from "@/components/ui/button"
import { clients } from "@/lib/content/firm"
import type { Faq } from "@/lib/content/faq"
import { getFeaturedProjects, toProjectCards } from "@/lib/content/projects"
import { services } from "@/lib/content/services"
import {
  contactDefaults,
  MAX_POINTS,
  type ContactProps,
  type FaqProps,
  type HeroProps,
  type MethodProps,
  type OfficeProps,
  type ProjectsProps,
} from "@/lib/home-content"
import { editorImage } from "@/lib/media"
import { cn } from "@/lib/utils"

/**
 * The front page's sections, drawn from the texts and pictures in Stjerne Editor (stjerne.config.tsx). The questions
 * are the ones marked "Vis på forsiden" on the page /faq, also edited there. The services, the projects, the
 * drawings and the client logos stay in code: they have pages of their own.
 */

const linkClass =
  "text-xs font-semibold tracking-[0.14em] uppercase underline decoration-lime decoration-2 underline-offset-4"

export function HeroSection({ eyebrow, title, text, primaryLabel, primaryHref, secondaryLabel, secondaryHref, image, alt, place, caption, editing }: HeroProps & { editing?: boolean }) {
  const lines = title.split("\n").map((line) => line.trim()).filter(Boolean)
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black text-white">
      <HeroReel editing={editing} image={image} alt={alt} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/40" />
      <div className="relative flex min-h-[100svh] flex-col justify-end">
        <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-8">
          {eyebrow ? <p data-stjerne-edit={editing ? "eyebrow" : undefined} className="text-xs font-semibold tracking-[0.18em] uppercase">{eyebrow}</p> : null}
          <ScaleBar className="mt-4 h-7 w-56" />
          <h1 data-stjerne-edit={editing ? "title" : undefined} className="mt-5 overflow-hidden font-display text-[clamp(3.2rem,8vw,6.75rem)] leading-[0.92] text-white">
            {lines.map((line, index) => (
              <span key={index} className="hero-line block">
                {line}
              </span>
            ))}
          </h1>
          {text ? <p data-stjerne-edit={editing ? "text" : undefined} className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{text}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryLabel ? (
              <Link href={safeHref(primaryHref)} data-stjerne-edit={editing ? "primaryLabel primaryHref" : undefined} className={cn(buttonVariants(), "bg-white text-ink hover:bg-white/90")}>
                {primaryLabel}
              </Link>
            ) : null}
            {secondaryLabel ? (
              <Link
                href={safeHref(secondaryHref)} data-stjerne-edit={editing ? "secondaryLabel secondaryHref" : undefined}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white"
                )}
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
        {place || caption ? (
          <div className="border-t border-white/25">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 text-[11px] tracking-[0.16em] text-white/75 uppercase">
              <span data-stjerne-edit={editing ? "place" : undefined}>{place}</span>
              <span data-stjerne-edit={editing ? "caption" : undefined}>{caption}</span>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function OfficeSection({ eyebrow, heading, text }: OfficeProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="max-w-3xl">
        {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">{eyebrow}</p> : null}
        {heading ? <h2 className="mt-3 text-4xl md:text-5xl">{heading}</h2> : null}
        {text ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p> : null}
      </Reveal>
      <ul className="mt-14 grid gap-px bg-border md:grid-cols-3">
        {services.map((service, index) => (
          <li key={service.id} className="reveal bg-background p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-xs tracking-[0.16em] text-lime">0{index + 1}</p>
              <ServiceMark id={service.id} />
            </div>
            <h3 className="mt-6 text-2xl">{service.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.lead}</p>
            <Link href={`/tjenester#${service.id}`} className={cn("mt-6 inline-block", linkClass)}>
              Les om tjenesten
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ProjectsSection({ eyebrow, heading, linkLabel }: ProjectsProps) {
  const [lead, ...rest] = toProjectCards(getFeaturedProjects())
  if (!lead) return null
  return (
    <section className="border-y border-border">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-5 py-10">
        <div>
          {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">{eyebrow}</p> : null}
          {heading ? <h2 className="mt-3 text-4xl">{heading}</h2> : null}
        </div>
        {linkLabel ? (
          <Link href="/prosjekter" className={cn("hidden", linkClass, "sm:inline")}>
            {linkLabel}
          </Link>
        ) : null}
      </div>
      <ProjectCardView project={lead} frame="bleed" />
      <ul className="mx-auto mt-8 grid max-w-6xl gap-8 px-5 pb-16 sm:grid-cols-3">
        {rest.map((project) => (
          <li key={project.slug}>
            <ProjectCardView project={project} />
          </li>
        ))}
      </ul>
      {linkLabel ? (
        <div className="mx-auto max-w-6xl px-5 pb-10 sm:hidden">
          <Link href="/prosjekter" className={linkClass}>
            {linkLabel}
          </Link>
        </div>
      ) : null}
    </section>
  )
}

export function MethodSection({ eyebrow, heading, steps }: MethodProps) {
  return (
    <section className="border-t border-border bg-background py-20 text-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">{eyebrow}</p> : null}
          {heading ? <h2 className="mt-3 max-w-2xl text-4xl">{heading}</h2> : null}
        </Reveal>
        <MethodList steps={steps} />
      </div>
    </section>
  )
}

export function FaqSection({ eyebrow, heading, linkLabel, items }: FaqProps & { items: Faq[] }) {
  return (
    <section className="border-t border-border bg-background py-20 text-foreground" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime uppercase">{eyebrow}</p> : null}
          <h2 id="faq-title" className="mt-3 max-w-md text-4xl">
            {heading || "Ofte stilte spørsmål"}
          </h2>
          {linkLabel ? (
            <Link href="/faq" className={cn("mt-6 inline-block", linkClass)}>
              {linkLabel}
            </Link>
          ) : null}
        </Reveal>
        {items.length ? <FaqList items={items} /> : null}
      </div>
    </section>
  )
}

export function ContactSection({ eyebrow, heading, text, points, buttonLabel, image, alt }: ContactProps) {
  const shown = points.map((point) => point.text.trim()).filter(Boolean).slice(0, MAX_POINTS)
  const picture = editorImage(image, contactDefaults.image)
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0">
        <Image
          src={picture.src}
          alt={alt}
          fill
          sizes="100vw"
          unoptimized={picture.unoptimized}
          className="hero-drift object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_32%_38%,oklch(0_0_0/0.9),oklch(0_0_0/0.78)_55%,oklch(0_0_0/0.84)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[32rem] bg-gradient-to-t from-black from-35% via-black/90 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr]">
          <div>
            {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-lime-on-dark uppercase">{eyebrow}</p> : null}
            {heading ? <h2 className="mt-3 text-4xl text-white md:text-5xl">{heading}</h2> : null}
            {text ? <p className="mt-3 max-w-xl text-white">{text}</p> : null}
            {shown.length ? (
              <ul className="mt-6 space-y-2 text-sm">
                {shown.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-2 h-px w-4 shrink-0 bg-lime-on-dark" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="border-t border-white/20 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <ContactFacts />
            {buttonLabel ? (
              <Link href="/kontakt" className={cn(buttonVariants(), "mt-8 bg-white text-ink hover:bg-white/90")}>
                {buttonLabel}
              </Link>
            ) : null}
          </div>
        </div>
        {clients.length > 0 ? (
          <div className="mt-16 border-t border-white/20 pt-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-lime-on-dark uppercase">Et utvalg kunder</p>
            <ul className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-8">
              {clients.map((client) => (
                <li key={client.name}>
                  <Image
                    src={client.src}
                    alt={client.name}
                    width={client.width}
                    height={client.height}
                    quality={100}
                    className="h-12 w-auto object-contain md:h-14"
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
