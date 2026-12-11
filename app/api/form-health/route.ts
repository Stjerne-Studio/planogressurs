import { createHash, timingSafeEqual } from "node:crypto"

import { formHealth, monitorSecret } from "@/lib/form-monitor"

/** Stjerne Portalen's daily check of the contact form (lib/form-monitor.ts). 404 until FORM_MONITOR_SECRET is set. */

export const dynamic = "force-dynamic"

const noStore = { "Cache-Control": "no-store" }

export async function GET(request: Request) {
  const secret = monitorSecret()
  if (!secret) return new Response("Not found", { status: 404, headers: noStore })
  if (!sameSecret(request.headers.get("authorization") ?? "", `Bearer ${secret}`)) return Response.json({ error: "Unauthorized" }, { status: 401, headers: noStore })
  return Response.json(await formHealth(), { headers: noStore })
}

function sameSecret(given: string, expected: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest()
  return timingSafeEqual(digest(given), digest(expected))
}
