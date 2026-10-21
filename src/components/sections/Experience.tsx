import { ArrowUpRight, Calendar, FolderGit2, MapPin } from 'lucide-react'
import { experience } from '../../data/experience'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        id="experience" index="04"
        eyebrow="Experience"
        title={
          <>
            Where I've <span className="text-gradient">shipped work.</span>
          </>
        }
        description="Most recent first."
      />

      <ol className="relative">
        {/* Timeline rail */}
        <span
          className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-linear-to-b from-violet/60 via-indigo/30 to-transparent md:left-[12.6875rem]"
          aria-hidden="true"
        />

        {experience.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 0.05} className="relative pb-12 pl-10 last:pb-0 md:pl-0">
            <div className="md:grid md:grid-cols-[11rem_1fr] md:gap-12">
              {/* Date column (desktop) */}
              <div className="hidden pt-1 text-right md:block">
                <p className="font-mono text-[0.8125rem] text-fg">
                  {job.start} –
                  <br />
                  {job.end}
                </p>
                {job.type && <p className="mt-1.5 text-xs text-fg-subtle">{job.type}</p>}
              </div>

              {/* Node */}
              <span
                className={cn(
                  'absolute top-1.5 left-0 grid size-[1.375rem] place-items-center rounded-full border md:left-[12rem]',
                  job.current ? 'border-violet/60 bg-ink-950' : 'border-white/15 bg-ink-900',
                )}
                aria-hidden="true"
              >
                <span className={cn('size-2 rounded-full', job.current ? 'animate-pulse-dot bg-success' : 'bg-fg-subtle')} />
              </span>

              <article className={cn('surface rounded-[var(--radius-card)] p-5 sm:p-7', job.current && 'ring-gradient')}>
                <header>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-lg font-semibold text-fg sm:text-xl">{job.role}</h3>
                    {job.current && (
                      <span className="rounded-full bg-success/12 px-2.5 py-0.5 text-xs font-medium text-success">Current</span>
                    )}
                  </div>
                  <p className="mt-1 text-[0.9375rem] text-fg-muted">
                    {job.companyHref ? (
                      <a
                        href={job.companyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-violet transition hover:text-fg"
                      >
                        {job.company}
                        <ArrowUpRight size={14} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="font-medium text-fg">{job.company}</span>
                    )}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem] text-fg-subtle">
                    <li className="flex items-center gap-1.5 md:hidden">
                      <Calendar size={14} aria-hidden="true" />
                      <span className="sr-only">Dates: </span>
                      {job.start} – {job.end}
                      {job.type && <span> · {job.type}</span>}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <MapPin size={14} aria-hidden="true" />
                      <span className="sr-only">Location: </span>
                      {job.location}
                    </li>
                    {job.project && (
                      <li className="flex items-center gap-1.5">
                        <FolderGit2 size={14} aria-hidden="true" />
                        <span>
                          Project:{' '}
                          <a
                            href={job.project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-fg-muted underline decoration-white/20 underline-offset-4 transition hover:text-fg hover:decoration-violet"
                          >
                            {job.project.name}
                            <span className="sr-only"> on GitHub (opens in a new tab)</span>
                          </a>
                        </span>
                      </li>
                    )}
                  </ul>
                </header>

                {job.summary && <p className="mt-5 text-[0.9375rem] text-fg">{job.summary}</p>}

                <ul className="mt-4 grid gap-2.5">
                  {job.highlights.map((h) => (
                    <li key={h} className="relative pl-5 text-[0.9375rem] leading-relaxed text-fg-muted">
                      <span className="absolute top-[0.65em] left-0 size-1.5 rounded-full bg-linear-to-br from-violet to-cyan" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {job.tech.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
