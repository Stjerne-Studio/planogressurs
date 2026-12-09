import { safeImage } from "@stjerne/editor/safe-url"

export function isDrawing(src: string) {
  return src.toLowerCase().endsWith(".png")
}

/** Where Stjerne Editor stores uploaded pictures (Vercel Blob); next.config.ts lets next/image optimise these. */
const BLOB = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i

/**
 * A picture chosen in Stjerne Editor, ready for next/image: the safe address (or the fallback), and whether
 * next/image may optimise it. Files on the site and uploads are optimised; any other https address is shown as it
 * is, because next/image refuses hosts next.config.ts doesn't list.
 */
export function editorImage(value: unknown, fallback: string): { src: string; unoptimized: boolean } {
  const src = safeImage(value) ?? fallback
  return { src, unoptimized: !(src.startsWith("/") || BLOB.test(src)) }
}
