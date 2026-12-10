"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * An <ol> that carries data-on-screen while any of it is visible. The steps' flowing lines (.method-flow in
 * globals.css) are redrawn on the main thread every frame, so they only run while they can be seen; otherwise a
 * phone spends most of its time drawing them, also far down the page.
 */
export function OnScreenList({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    const observer = new IntersectionObserver(([entry]) => list.toggleAttribute("data-on-screen", entry.isIntersecting))
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  )
}
