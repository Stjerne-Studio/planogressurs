import type { Metadata } from "next"
import Editor from "./editor"

/**
 * Stjerne Editor (@stjerne/editor). Only Stjerne Portalen may frame this page, and it is never indexed:
 * next.config sets frame-ancestors and X-Robots-Tag for /stjerne-editor (see the package README).
 */
export const metadata: Metadata = {
  title: "Stjerne Editor",
  robots: { index: false, follow: false },
}

export default function StjerneEditorPage() {
  return <Editor />
}
