import { NextResponse } from 'next/server'

/**
 * POST /api/contact -- real backend for the contact form + newsletter form.
 *
 * Delivery options (first configured wins):
 *   1. RESEND_API_KEY   -> sends via Resend's REST API (no SDK dependency)
 *   2. FORMSPREE_ENDPOINT -> forwards the JSON payload to a Formspree form
 *
 * If neither env var is set, returns 503 { ok:false, code:'NOT_CONFIGURED' }
 * so the client can show the direct email fallback instead of faking success.
 *
 * Recipient defaults to the artist's confirmed email (abxpressionworkmusic@gmail.com)
 * unless CONTACT_TO_EMAIL overrides it.
 */

const ALLOWED_SUBJECTS = ['booking', 'production', 'press', 'general', 'newsletter'] as const
type Subject = (typeof ALLOWED_SUBJECTS)[number]

const SUBJECT_LABELS: Record<Subject, string> = {
  booking: 'Booking & Features',
  production: 'Production & Beats',
  press: 'Press & Media',
  general: 'General Inquiry',
  newsletter: 'Newsletter signup',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME = 120
const MAX_EMAIL = 254
const MAX_MESSAGE = 5000

const DEFAULT_TO = 'abxpressionworkmusic@gmail.com'
const DEFAULT_FROM = 'AB Xpression Website <onboarding@resend.dev>'

interface ContactPayload {
  name?: string
  email?: string
  subject?: string
  message?: string
  kind?: string
  /** Honeypot field: must stay empty. Bots fill it in. */
  company?: string
}

function bad(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  let payload: ContactPayload
  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return bad('Invalid JSON body')
  }

  // Honeypot -- pretend success so bots don't retry, but send nothing.
  if (typeof payload.company === 'string' && payload.company.trim() !== '') {
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  }

  const kind = payload.kind === 'newsletter' ? 'newsletter' : 'contact'
  const subjectRaw = (payload.subject ?? '').toString().trim().toLowerCase()
  const subject: Subject = (ALLOWED_SUBJECTS as readonly string[]).includes(subjectRaw)
    ? (subjectRaw as Subject)
    : kind === 'newsletter'
      ? 'newsletter'
      : 'general'

  const email = (payload.email ?? '').toString().trim()
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    return bad('Please enter a valid email address.')
  }

  if (kind === 'newsletter') {
    // Newsletter only needs an email address.
    const text = `New newsletter signup\n\nEmail: ${email}`
    const delivered = await deliver({
      subject: 'Newsletter signup',
      text,
      replyTo: email,
      kind,
    })
    if (!delivered.ok) return delivered.response
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  }

  const name = (payload.name ?? '').toString().trim()
  const message = (payload.message ?? '').toString().trim()

  if (!name || name.length > MAX_NAME) return bad('Please enter your name.')
  if (!message || message.length < 5) return bad('Please enter a message (at least 5 characters).')
  if (message.length > MAX_MESSAGE) return bad('Message is too long (max 5000 characters).')

  const text = [
    `New contact form message from the AB Xpression website`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry: ${SUBJECT_LABELS[subject]}`,
    ``,
    `Message:`,
    message,
  ].join('\n')

  const delivered = await deliver({
    subject: `${SUBJECT_LABELS[subject]} - ${name}`,
    text,
    replyTo: email,
    kind: 'contact',
  })
  if (!delivered.ok) return delivered.response

  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}

async function deliver(args: {
  subject: string
  text: string
  replyTo: string
  kind: 'contact' | 'newsletter'
}): Promise<{ ok: true } | { ok: false; response: NextResponse }> {
  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_TO
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM

  // 1. Resend
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject: args.subject,
          text: args.text,
          reply_to: args.replyTo,
        }),
      })
      if (!res.ok) {
        const detail = await res.text().catch(() => '')
        console.error('[api/contact] Resend error', res.status, detail.slice(0, 500))
        return { ok: false, response: bad('Email service rejected the message.', 502) }
      }
      return { ok: true }
    } catch (err) {
      console.error('[api/contact] Resend request failed', err)
      return { ok: false, response: bad('Email service unreachable.', 502) }
    }
  }

  // 2. Formspree
  if (process.env.FORMSPREE_ENDPOINT) {
    try {
      const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          subject: args.subject,
          message: args.text,
          email: args.replyTo,
          _replyto: args.replyTo,
        }),
      })
      if (!res.ok) {
        console.error('[api/contact] Formspree error', res.status)
        return { ok: false, response: bad('Form service rejected the message.', 502) }
      }
      return { ok: true }
    } catch (err) {
      console.error('[api/contact] Formspree request failed', err)
      return { ok: false, response: bad('Form service unreachable.', 502) }
    }
  }

  // 3. Not configured -- tell the client so it can offer the direct email fallback.
  return {
    ok: false,
    response: NextResponse.json(
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        error: `Contact form isn't connected yet. Email ${to} directly.`,
        fallbackEmail: to,
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    ),
  }
}
