"use client"

import { StjerneEditor } from "@stjerne/editor/editor"
import { config, stjernePages } from "@/stjerne.config"

/** The site's blocks and pages, handed to the editor in the browser (a Puck config can't come from the server). */
export default function Editor() {
  return <StjerneEditor config={config} pages={stjernePages} />
}
