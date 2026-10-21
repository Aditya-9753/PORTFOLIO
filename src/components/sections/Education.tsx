import { Award, BadgeCheck, ExternalLink, GraduationCap } from 'lucide-react'
import { certifications } from '../../data/certifications'
import { education } from '../../data/education'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <Section id="education">
      <SectionHeading id="education" index="05" eyebrow="Education" title="Computer Science foundations." />

      <div className="grid gap-5">
        {education.map((edu) => (
          <Reveal key={edu.institution}>
            <article className="surface ring-gradient relative overflow-hidden rounded-[var(--radius-card)] p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.22),transparent)]"
                aria-hidden="true"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-violet/25 to-blue/15 text-violet ring-1 ring-white/10" aria-hidden="true">
                  <GraduationCap size={26} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-semibold text-fg sm:text-2xl">
                    {edu.degree} <span className="text-fg-muted">in</span> {edu.field}
                  </h3>
                  <p className="mt-1.5 text-fg-muted">{edu.institution}</p>
                </div>
                <dl className="flex gap-3 sm:flex-col sm:items-end sm:gap-2">
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2 sm:text-right">
                    <dt className="text-[0.7rem] tracking-wide text-fg-subtle uppercase">Duration</dt>
                    <dd className="mt-0.5 font-mono text-[0.8125rem] text-fg">
                      {edu.start} – {edu.end}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2 sm:text-right">
                    <dt className="text-[0.7rem] tracking-wide text-fg-subtle uppercase">Grade</dt>
                    <dd className="mt-0.5 font-mono text-[0.8125rem] text-fg">{edu.grade}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" className="pt-0 sm:pt-0">
      <SectionHeading id="certifications" index="06" eyebrow="Certifications" title="Continued learning." />

      <ul className="grid gap-4 md:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal as="li" key={cert.title} delay={i * 0.06} className="h-full">
            <article className="group surface ring-gradient-hover flex h-full flex-col rounded-[var(--radius-card)] p-6 transition-[border-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-violet/30">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-violet/12 text-violet" aria-hidden="true">
                  <Award size={20} />
                </span>
                <span className="font-mono text-sm text-fg-subtle">{cert.year}</span>
              </div>
              <h3 className="mt-5 text-[1.0625rem] leading-snug font-semibold text-fg">{cert.title}</h3>
              <p className="mt-2 flex items-start gap-1.5 text-sm text-fg-muted">
                <BadgeCheck size={15} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
                {cert.issuer}
              </p>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-violet transition hover:text-fg"
                >
                  View credential
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
