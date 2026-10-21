import { profile } from '../data/profile'

export interface ContactMessage {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>

/** Public form endpoint (e.g. Formspree). Empty → the form falls back to the visitor's email app. */
export const contactEndpoint = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '').trim()
export const hasContactEndpoint = contactEndpoint.length > 0

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const limits = { name: 80, subject: 120, message: 2000 } as const

export function validateContact(values: ContactMessage): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (name.length < 2) errors.name = 'Please enter your name.'
  else if (name.length > limits.name) errors.name = `Please keep your name under ${limits.name} characters.`

  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address, like name@example.com.'

  if (subject.length < 3) errors.subject = 'Please add a short subject.'
  else if (subject.length > limits.subject) errors.subject = `Please keep the subject under ${limits.subject} characters.`

  if (message.length < 10) errors.message = 'Please write a message of at least 10 characters.'
  else if (message.length > limits.message) errors.message = `Please keep the message under ${limits.message} characters.`

  return errors
}

/**
 * POST the message to the configured form endpoint. Resolves only when the service confirms receipt;
 * throws with a human-readable message otherwise.
 */
export async function sendContactMessage(values: ContactMessage, signal?: AbortSignal): Promise<void> {
  if (!hasContactEndpoint) throw new Error('No contact form endpoint is configured.')

  let response: Response
  try {
    response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        _subject: `Portfolio: ${values.subject.trim()}`,
        _replyto: values.email.trim(),
      }),
      signal,
    })
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw err
    throw new Error('Network error — please check your connection and try again.', { cause: err })
  }

  if (!response.ok) {
    let detail = ''
    try {
      const data = (await response.json()) as { errors?: Array<{ message?: string }>; error?: string }
      detail = data.errors?.map((e) => e.message).filter(Boolean).join(' ') || data.error || ''
    } catch {
      /* non-JSON error body */
    }
    throw new Error(detail || `The message service responded with an error (${response.status}).`)
  }
}

/** mailto: link with the message pre-filled, for when no endpoint is configured. */
export function buildMailto(values: ContactMessage): string {
  const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
  const params = new URLSearchParams({ subject: values.subject.trim(), body })
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${profile.email}?${params.toString().replace(/\+/g, '%20')}`
}
