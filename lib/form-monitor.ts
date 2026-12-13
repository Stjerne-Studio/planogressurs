import { brevoConfigured, parseMailbox } from "@/lib/brevo-mail"
import { firm } from "@/lib/content/firm"

/**
 * Stjerne Portalen watches this form (Kunder → the customer → Kontaktskjema). Two links, both with FORM_MONITOR_SECRET:
 * the portal calls /api/form-health every morning, and the form reports here when a send fails before it reaches Brevo.
 * Only the site's tag and a short code ever leave this file, never what the visitor wrote.
 */

export const SITE_TAG = "planogressurs"

export type FormProblem = "send_failed" | "not_configured" | "bot_blocked" | "rate_limited"

type Check = { id: string; ok: boolean; note?: string }

export function mailSettings() {
  return {
    from: process.env.BREVO_FROM?.trim() || `Plan og Ressurs <${firm.formEmail}>`,
    to: process.env.CONTACT_TO_EMAIL?.trim() || firm.leaderEmail,
  }
}

export function monitorSecret() {
  return process.env.FORM_MONITOR_SECRET?.trim() || null
}

/** Tells the portal about a failed send. Never throws and never holds up the visitor: call it from after(). */
export async function reportFormProblem(code: FormProblem, detail?: string) {
  const secret = monitorSecret()
  const portal = process.env.FORM_MONITOR_URL?.trim().replace(/\/$/, "")
  if (!secret || portal !== "https://portalen.stjernestudio.no") return
  try {
    const response = await fetch(`${portal}/api/forms/signal`, {
      method: "POST",
      redirect: "error",
      headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" },
      body: JSON.stringify({ tag: SITE_TAG, code, detail }),
      signal: AbortSignal.timeout(5_000),
    })
    await response.body?.cancel().catch(() => undefined)
  } catch {
    // The portal being down must not matter to the form.
  }
}

/** What /api/form-health answers: is everything the form needs in place, and does Brevo accept it. */
export async function formHealth() {
  const { from, to } = mailSettings()
  const validAddress = (value: string) => /^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(parseMailbox(value).email)
  const checks: Check[] = [
    { id: "signal", ok: process.env.FORM_MONITOR_URL?.trim().replace(/\/$/, "") === "https://portalen.stjernestudio.no" },
    { id: "api_key", ok: brevoConfigured() },
    { id: "sender", ok: validAddress(from) },
    { id: "recipient", ok: validAddress(to) },
  ]
  const key = process.env.BREVO_API_KEY?.trim()
  if (key) {
    const access = await keyCheck(key)
    checks.push(access.check)
    if (access.full) checks.push(await senderCheck(key, parseMailbox(from).email))
  }
  return { tag: SITE_TAG, ok: checks.every((check) => check.ok), checks }
}

/**
 * Brevo accepts the key. A full key reads the account. A restricted key (Brevo can limit a key to some resources) gets
 * 403 permission_denied there, so it must reach the transactional email statistics instead; it can't read the senders
 * either, so the sender domain is left to the send itself (a refused sender comes back as send_failed).
 */
async function keyCheck(key: string): Promise<{ check: Check; full: boolean }> {
  const account = await brevoGet("/v3/account", key)
  if (account.ok) return { check: { id: "brevo_account", ok: true }, full: true }
  if (account.status !== 403) return { check: { id: "brevo_account", ok: false, note: account.note }, full: false }
  const smtp = await brevoGet("/v3/smtp/statistics/aggregatedReport?days=1", key)
  if (smtp.ok) return { check: { id: "brevo_account", ok: true, note: "begrenset nøkkel, avsenderdomenet sjekkes ikke" }, full: false }
  return { check: { id: "brevo_account", ok: false, note: smtp.status === 403 ? "nøkkelen har ikke tilgang til e-post" : smtp.note }, full: false }
}

/** The sender's domain is authenticated in Brevo, or the address itself is an active sender. */
async function senderCheck(key: string, email: string): Promise<Check> {
  const domain = email.split("@")[1]?.toLowerCase() ?? ""
  const domains = await brevoGet("/v3/senders/domains", key)
  const list = (domains.body as { domains?: { domain_name?: string; authenticated?: boolean }[] } | null)?.domains ?? []
  if (list.some((item) => item.domain_name?.toLowerCase() === domain && item.authenticated)) return { id: "sender_domain", ok: true }
  const senders = await brevoGet("/v3/senders", key)
  const active = ((senders.body as { senders?: { email?: string; active?: boolean }[] } | null)?.senders ?? []).some(
    (item) => item.email?.toLowerCase() === email.toLowerCase() && item.active,
  )
  if (active) return { id: "sender_domain", ok: true }
  return { id: "sender_domain", ok: false, note: domains.ok ? `${domain} er ikke autentisert` : domains.note }
}

async function brevoGet(path: string, key: string): Promise<{ ok: boolean; status: number | null; body: unknown; note?: string }> {
  try {
    const response = await fetch(`https://api.brevo.com${path}`, {
      headers: { accept: "application/json", "api-key": key },
      cache: "no-store",
      signal: AbortSignal.timeout(4_000),
    })
    if (!response.ok) {
      await response.body?.cancel().catch(() => undefined)
      const note = response.status === 401 ? "Brevo avviste nøkkelen (401)" : `Brevo svarte ${response.status}`
      return { ok: false, status: response.status, body: null, note }
    }
    return { ok: true, status: response.status, body: await response.json().catch(() => null) }
  } catch {
    return { ok: false, status: null, body: null, note: "Brevo svarte ikke" }
  }
}
