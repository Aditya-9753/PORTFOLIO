import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  id: string
  /** Two-digit section number shown before the eyebrow, e.g. "01". */
  index?: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ id, index, eyebrow, title, description, align = 'left', className }: SectionHeadingProps) {
  return (
    <Reveal className={cn('mb-10 max-w-2xl sm:mb-14', align === 'center' && 'mx-auto text-center', className)}>
      <p className={cn('mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-violet uppercase', align === 'center' && 'justify-center')}>
        {index && (
          <span className="text-fg-subtle" aria-hidden="true">
            {index}
          </span>
        )}
        <span className="h-px w-8 bg-linear-to-r from-violet to-cyan" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="text-[clamp(1.85rem,1.2rem+2.6vw,2.85rem)] leading-[1.1] font-semibold text-fg">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{description}</p>}
    </Reveal>
  )
}

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

/** Page section with consistent vertical rhythm and a labelled landmark. */
export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative py-16 sm:py-24', className)}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
