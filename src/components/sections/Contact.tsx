import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { ArrowUpRight, Check, CircleAlert, CircleCheck, Copy, LoaderCircle, Mail, Phone, Send } from 'lucide-react'
import { profile } from '../../data/profile'
import {
  buildMailto,
  hasContactEndpoint,
  limits,
  sendContactMessage,
  validateContact,
  type ContactErrors,
  type ContactMessage,
} from '../../lib/contact'
import { cn, telHref } from '../../lib/utils'
import { Button } from '../ui/Button'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'mail-opened' } | { kind: 'error'; message: string }

const empty: ContactMessage = { name: '', email: '', subject: '', message: '' }
const fieldOrder: Array<keyof ContactMessage> = ['name', 'email', 'subject', 'message']

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email)
          setCopied(true)
        } catch {
          /* clipboard blocked — the mailto link remains available */
        }
      }}
      className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-fg-muted transition hover:border-white/25 hover:text-fg"
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
    >
      {copied ? <Check size={15} className="text-success" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}

interface ContactRowProps {
  icon: ReactNode
  label: string
  value: string
  href: string
  external?: boolean
  action?: ReactNode
}

function ContactRow({ icon, label, value, href, external, action }: ContactRowProps) {
  return (
    <li className="group relative flex items-center gap-3 rounded-2xl border border-white/6 bg-white/[0.02] p-3.5 transition-colors sm:gap-4 sm:p-4 hover:border-white/12 hover:bg-white/[0.04]">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet/12 text-violet" aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-fg-subtle">{label}</p>
        <a
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="block text-[0.8125rem] font-medium [overflow-wrap:anywhere] text-fg min-[400px]:text-sm sm:text-[0.9375rem] after:absolute after:inset-0 after:rounded-2xl after:content-['']"
        >
          {value}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      </div>
      {action ?? (
        <ArrowUpRight size={17} className="shrink-0 text-fg-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden="true" />
      )}
    </li>
  )
}

interface FieldProps {
  id: keyof ContactMessage
  label: string
  error?: string
  hint?: ReactNode
  children: ReactNode
}

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={`contact-${id}`} className="text-sm font-medium text-fg">
          {label}
        </label>
        {hint}
      </div>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
          <CircleAlert size={14} className="shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-[0.9375rem] text-fg placeholder:text-fg-subtle/80 transition-[border-color,box-shadow] outline-none focus:border-violet/70 focus:ring-4 focus:ring-violet/15'

export function Contact() {
  const [values, setValues] = useState<ContactMessage>(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ContactMessage, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = event.target.name as keyof ContactMessage
    const next = { ...values, [key]: event.target.value }
    setValues(next)
    // Re-validate a field live only after the visitor has left it once.
    if (touched[key]) setErrors((prev) => ({ ...prev, [key]: validateContact(next)[key] }))
    if (status.kind === 'error') setStatus({ kind: 'idle' })
  }

  const onBlur = (key: keyof ContactMessage) => {
    setTouched((prev) => ({ ...prev, [key]: true }))
    setErrors((prev) => ({ ...prev, [key]: validateContact(values)[key] }))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status.kind === 'sending') return

    // Honeypot: real visitors never see or fill this field.
    const trap = new FormData(event.currentTarget).get('company')
    if (trap) return

    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })
    const firstInvalid = fieldOrder.find((k) => nextErrors[k])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus()
      return
    }

    if (!hasContactEndpoint) {
      window.location.href = buildMailto(values)
      setStatus({ kind: 'mail-opened' })
      return
    }

    setStatus({ kind: 'sending' })
    try {
      await sendContactMessage(values)
      setStatus({ kind: 'sent' })
      setValues(empty)
      setTouched({})
    } catch (err) {
      setStatus({ kind: 'error', message: (err as Error).message })
    }
  }

  useEffect(() => {
    if (status.kind === 'sent' || status.kind === 'error' || status.kind === 'mail-opened') statusRef.current?.focus()
  }, [status.kind])

  const describedBy = (key: keyof ContactMessage) => (errors[key] ? `contact-${key}-error` : undefined)
  const fieldClass = (key: keyof ContactMessage) =>
    cn(inputClass, errors[key] ? 'border-danger/70 focus:border-danger focus:ring-danger/15' : 'border-white/10 hover:border-white/20')

  return (
    <Section id="contact">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgb(99_102_241/0.16),transparent)]" aria-hidden="true" />

      <SectionHeading
        id="contact" index="09"
        eyebrow="Contact"
        title={
          <>
            Let's build something <span className="text-gradient">useful.</span>
          </>
        }
        description="Open to frontend, full-stack and AI application roles. The fastest way to reach me is email."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-8">
        <Reveal className="min-w-0">
          <ul className="grid grid-cols-1 gap-3">
            <ContactRow icon={<Mail size={18} />} label="Email" value={profile.email} href={`mailto:${profile.email}`} action={<CopyEmailButton />} />
            {profile.showPhone && <ContactRow icon={<Phone size={18} />} label="Phone" value={profile.phone} href={telHref(profile.phone)} />}
            <ContactRow
              icon={<LinkedinIcon size={17} />}
              label="LinkedIn"
              value={`in/${profile.linkedin.handle}`}
              href={profile.linkedin.href}
              external
            />
            <ContactRow icon={<GithubIcon size={18} />} label="GitHub" value={`@${profile.github.handle}`} href={profile.github.href} external />
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <form ref={formRef} onSubmit={onSubmit} noValidate className="surface relative rounded-[var(--radius-card)] p-5 sm:p-8" aria-describedby="contact-form-note">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={onChange}
                  onBlur={() => onBlur('name')}
                  maxLength={limits.name + 20}
                  aria-invalid={!!errors.name}
                  aria-describedby={describedBy('name')}
                  className={fieldClass('name')}
                  placeholder="Your name"
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={onChange}
                  onBlur={() => onBlur('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy('email')}
                  className={fieldClass('email')}
                  placeholder="you@company.com"
                />
              </Field>
            </div>
            <div className="mt-5 grid gap-5">
              <Field id="subject" label="Subject" error={errors.subject}>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={onChange}
                  onBlur={() => onBlur('subject')}
                  maxLength={limits.subject + 20}
                  aria-invalid={!!errors.subject}
                  aria-describedby={describedBy('subject')}
                  className={fieldClass('subject')}
                  placeholder="Frontend role, project, collaboration…"
                />
              </Field>
              <Field
                id="message"
                label="Message"
                error={errors.message}
                hint={
                  <span className={cn('font-mono text-xs', values.message.length > limits.message ? 'text-danger' : 'text-fg-subtle')} aria-hidden="true">
                    {values.message.length}/{limits.message}
                  </span>
                }
              >
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={onChange}
                  onBlur={() => onBlur('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={describedBy('message')}
                  className={cn(fieldClass('message'), 'min-h-36 resize-y')}
                  placeholder="A few lines about what you have in mind."
                />
              </Field>
            </div>

            {/* Honeypot */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="contact-form-note" className="text-xs leading-relaxed text-fg-subtle">
                {hasContactEndpoint
                  ? 'Your message is delivered straight to my inbox.'
                  : 'This opens your email app with the message pre-filled — nothing is sent until you press send there.'}
              </p>
              <Button
                type="submit"
                size="lg"
                disabled={status.kind === 'sending'}
                icon={status.kind === 'sending' ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={16} />}
                className="shrink-0"
              >
                {status.kind === 'sending' ? 'Sending…' : hasContactEndpoint ? 'Send message' : 'Open in email app'}
              </Button>
            </div>

            <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
              {status.kind === 'sent' && (
                <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-success/25 bg-success/[0.07] p-4 text-sm text-fg">
                  <CircleCheck size={18} className="mt-px shrink-0 text-success" aria-hidden="true" />
                  Thanks — your message was delivered. I'll reply to the email address you provided.
                </p>
              )}
              {status.kind === 'mail-opened' && (
                <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-cyan/25 bg-cyan/[0.06] p-4 text-sm text-fg-muted">
                  <Mail size={18} className="mt-px shrink-0 text-cyan" aria-hidden="true" />
                  <span>
                    Your email app should now be open with the message ready to send. If nothing happened, email me directly at{' '}
                    <a href={`mailto:${profile.email}`} className="font-medium text-fg underline decoration-white/25 underline-offset-4">
                      {profile.email}
                    </a>
                    .
                  </span>
                </p>
              )}
              {status.kind === 'error' && (
                <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger/[0.07] p-4 text-sm text-fg">
                  <CircleAlert size={18} className="mt-px shrink-0 text-danger" aria-hidden="true" />
                  <span>
                    Your message wasn't sent. {status.message} You can also email me at{' '}
                    <a href={`mailto:${profile.email}`} className="font-medium underline decoration-white/25 underline-offset-4">
                      {profile.email}
                    </a>
                    .
                  </span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
