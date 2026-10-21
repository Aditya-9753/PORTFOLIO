import type { PointerEvent } from 'react'
import { ArrowUpRight, Globe } from 'lucide-react'
import type { Project } from '../../types'
import { cn } from '../../lib/utils'
import { GithubIcon } from '../ui/BrandIcons'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { Tag } from '../ui/Tag'
import { ProjectCover } from './ProjectCover'

interface ProjectCardProps {
  project: Project
  onOpen: (slug: string) => void
  variant?: 'hero' | 'featured' | 'compact'
}

/** Pointer-follow spotlight: sets CSS vars consumed by the overlay gradient. */
function trackPointer(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
}

export function ProjectCard({ project, onOpen, variant = 'featured' }: ProjectCardProps) {
  const cover = project.images[0]
  const isHero = variant === 'hero'
  const isCompact = variant === 'compact'
  const stackShown = project.stack.slice(0, isCompact ? 4 : 6)
  const hidden = project.stack.length - stackShown.length

  return (
    <article
      onPointerMove={trackPointer}
      className={cn(
        'group surface ring-gradient-hover relative flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] transition-[border-color,translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-violet/30 hover:shadow-[0_30px_60px_-30px_rgb(99_102_241/0.45)]',
        isHero && 'lg:grid lg:grid-cols-[1fr_1.15fr]',
      )}
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgb(139 92 246 / 0.10), transparent 60%)' }}
        aria-hidden="true"
      />

      {/* Media */}
      <div
        className={cn(
          'relative overflow-hidden border-b border-white/6 bg-ink-850',
          isHero ? 'aspect-[16/10] lg:order-2 lg:aspect-auto lg:border-b-0 lg:border-l' : 'aspect-[16/10]',
        )}
      >
        {cover ? (
          <ResponsiveImage
            image={cover}
            sizes={isHero ? '(min-width: 1024px) 600px, 100vw' : isCompact ? '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 560px, 100vw'}
            className={cn('size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]', isHero ? 'object-left-top' : 'object-top')}
          />
        ) : (
          <ProjectCover project={project} className="size-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink-950/50 via-transparent to-transparent" aria-hidden="true" />
        {project.live && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/75 px-2.5 py-1 text-[0.7rem] font-medium text-fg ring-1 ring-white/10 backdrop-blur">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Live demo
          </span>
        )}
      </div>

      {/* Body */}
      <div className={cn('flex flex-1 flex-col p-5 sm:p-6', isHero && 'lg:p-9')}>
        <p className="mb-2 font-mono text-[0.7rem] tracking-[0.16em] text-violet uppercase">{project.category}</p>
        <h3 className={cn('font-semibold text-fg', isHero ? 'text-2xl sm:text-3xl' : 'text-xl')}>
          {/* Stretched button: the whole card opens the details view. */}
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="text-left after:absolute after:inset-0 after:z-20 after:content-[''] focus-visible:outline-none after:rounded-[var(--radius-card)] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-violet"
            aria-haspopup="dialog"
          >
            {project.name}
            <span className="sr-only"> — view project details</span>
          </button>
        </h3>
        <p className={cn('mt-3 leading-relaxed text-fg-muted', isCompact ? 'text-sm' : 'text-[0.9375rem]')}>
          {isHero || !isCompact ? project.summary : project.tagline}
        </p>

        {isHero && project.associatedWith && (
          <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-cyan/20 bg-cyan/[0.06] px-3 py-1 text-xs text-cyan">
            Associated with {project.associatedWith}
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {stackShown.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
          {hidden > 0 && (
            <li>
              <Tag className="text-fg-subtle">+{hidden}</Tag>
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-2 pt-6">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-violet" aria-hidden="true">
            View details
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="flex-1" />
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-30 grid size-9 place-items-center rounded-full border border-white/10 text-fg-muted transition hover:border-white/25 hover:text-fg"
            aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
          >
            <GithubIcon size={16} />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-30 grid size-9 place-items-center rounded-full border border-white/10 text-fg-muted transition hover:border-white/25 hover:text-fg"
              aria-label={`${project.name} live demo (opens in a new tab)`}
            >
              <Globe size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
