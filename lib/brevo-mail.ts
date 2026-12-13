import type { RenderedEmail } from "@/lib/contact-email"

const BREVO_URL = "https://api.brevo.com/v3/smtp/email"

/** A failed send. `status` is Brevo's HTTP status, or null when Brevo didn't answer in time. */
export class BrevoError extends Error {
  constructor(message: string, readonly status: number | null) {
    super(message)
    this.name = "BrevoError"
  }
}

export function brevoConfigured() {
  return Boolean(process.env.BREVO_API_KEY?.trim())
}

/** Splits `Name <address>` into its parts; a bare address comes back without a name. */
export function parseMailbox(value: string) {
  const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
  if (!match) return { name: undefined, email: value.trim() }
  const name = match[1].replace(/^"|"$/g, "").trim()
  return { name: name || undefined, email: match[2].trim() }
}

export async function sendBrevoMail({
  from,
  to,
  replyTo,
  mail,
  tags,
}: {
  from: string
  to: string
  replyTo: string
  mail: RenderedEmail
  tags: string[]
}) {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  if (!apiKey) throw new BrevoError("Brevo is not configured", null)

  const sender = parseMailbox(from)
  const recipient = parseMailbox(to)
  const response = await fetch(BREVO_URL, {
    method: "POST",
    redirect: "error",
    headers: {
      accept: "application/json",
      "api-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: { email: sender.email, name: sender.name },
      to: [{ email: recipient.email, name: recipient.name }],
      replyTo: { email: replyTo },
      subject: mail.subject,
      htmlContent: mail.html,
      textContent: mail.text,
      tags,
    }),
    signal: AbortSignal.timeout(10_000),
  }).catch((error: unknown) => {
    throw new BrevoError(error instanceof Error ? error.message : "Brevo did not answer", null)
  })

  if (response.ok) return

  const body = (await response.json().catch(() => null)) as { message?: string; code?: string } | null
  throw new BrevoError(body?.message || body?.code || `Brevo returned ${response.status}`, response.status)
}
