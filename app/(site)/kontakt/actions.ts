"use server"

import { checkBotId } from "botid/server"
import { headers } from "next/headers"
import { after } from "next/server"

import { BrevoError, brevoConfigured, sendBrevoMail } from "@/lib/brevo-mail"
import { renderInquiryEmail, renderReceiptEmail } from "@/lib/contact-email"
import { firm } from "@/lib/content/firm"
import { parseInquiry, type ContactFormState } from "@/lib/contact-inquiry"
import { mailSettings, reportFormProblem, SITE_TAG } from "@/lib/form-monitor"

const WINDOW_MS = 10 * 60 * 1000
const MAX_SENDS = 8
const recentSends = new Map<string, number[]>()

/**
 * Sends the inquiry to Plan og Ressurs through Brevo, then a receipt to the visitor. The receipt holds only fixed text
 * and the chosen kind (lib/contact-email.ts), so a stranger's address can't be used to send our mail with their words.
 * Failures before Brevo accepts the inquiry are reported to Stjerne Portalen (lib/form-monitor.ts).
 */
export async function sendContact(
  _previous: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  if (String(formData.get("firma_nettsted") ?? "").trim()) {
    return { sent: true, error: "", revision: Date.now(), receipt: false }
  }

  const parsed = parseInquiry(formData)
  if (!parsed.ok)
    return { sent: false, error: parsed.error, revision: 0, receipt: false }

  if (await looksLikeBot()) {
    after(() => reportFormProblem("bot_blocked"))
    return failed(
      `Vi kunne ikke sende henvendelsen fra denne nettleseren. Send e-post direkte til ${firm.email}.`
    )
  }

  if (isRateLimited(await clientIp())) {
    after(() => reportFormProblem("rate_limited"))
    return failed(
      `For mange henvendelser. Prøv igjen om litt, eller send e-post til ${firm.email}.`
    )
  }

  if (!brevoConfigured()) {
    console.error("[contact] Brevo is not configured")
    after(() => reportFormProblem("not_configured", "BREVO_API_KEY mangler"))
    return failed(
      `Vi fikk ikke sendt henvendelsen. Send e-post direkte til ${firm.email}.`
    )
  }

  const inquiry = parsed.inquiry
  const { from, to } = mailSettings()

  try {
    await sendBrevoMail({
      from,
      to,
      replyTo: inquiry.email,
      mail: renderInquiryEmail(inquiry),
      tags: [SITE_TAG, "henvendelse"],
    })
  } catch (error) {
    console.error(
      "[contact] Inquiry mail failed",
      error instanceof BrevoError ? error.status : "unknown"
    )
    // Only a code goes to the portal: Brevo's message can quote the visitor's address.
    const detail =
      error instanceof BrevoError
        ? error.status
          ? `brevo_${error.status}`
          : "brevo_unreachable"
        : "unknown"
    after(() => reportFormProblem("send_failed", detail))
    return failed(
      `Vi fikk ikke sendt henvendelsen. Prøv igjen, eller send e-post direkte til ${firm.email}.`
    )
  }

  // Brevo has accepted the inquiry, so the form worked: a failed receipt is only logged, not reported.
  let receiptSent = false
  try {
    await sendBrevoMail({
      from,
      to: inquiry.email,
      replyTo: firm.email,
      mail: renderReceiptEmail(inquiry),
      tags: [SITE_TAG, "kvittering"],
    })
    receiptSent = true
  } catch (error) {
    console.error(
      "[contact] Receipt request failed",
      error instanceof BrevoError ? error.status : "unknown"
    )
  }

  return { sent: true, error: "", revision: Date.now(), receipt: receiptSent }
}

function failed(error: string): ContactFormState {
  return { sent: false, error, revision: 0, receipt: false }
}

/** Vercel BotID verdict. Fails open: if the check itself breaks, the visitor's request still goes through. */
async function looksLikeBot() {
  try {
    const verification = await checkBotId()
    return verification.isBot
  } catch (error) {
    console.error(
      "[contact] BotID check failed",
      error instanceof BrevoError ? error.status : "unknown"
    )
    return false
  }
}

async function clientIp() {
  const headerList = await headers()
  const forwarded = headerList.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return headerList.get("x-real-ip") ?? "unknown"
}

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (recentSends.get(ip) ?? []).filter(
    (sentAt) => now - sentAt < WINDOW_MS
  )
  if (recent.length >= MAX_SENDS) {
    recentSends.set(ip, recent)
    return true
  }
  recent.push(now)
  recentSends.set(ip, recent)
  if (recentSends.size > 500) {
    for (const [key, stamps] of recentSends) {
      if (stamps.every((sentAt) => now - sentAt >= WINDOW_MS))
        recentSends.delete(key)
    }
  }
  return false
}
