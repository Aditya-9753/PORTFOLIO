import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { m } from 'motion/react'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Info, X } from 'lucide-react'
import type { Project } from '../../types'
import { useDialog } from '../../hooks/useDialog'
import { cn, hostname } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { GithubIcon } from '../ui/BrandIcons'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { Tag } from '../ui/Tag'
import { ProjectCover } from './ProjectCover'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  useDialog(true, panelRef, onClose)

  const images = project.images
  const current = images[index]
  const titleId = `project-${project.slug}-title`
  const step = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length)

  return createPortal(
    <m.div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-md" onClick={onClose} aria-hidden="true" />

      <m.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-900 shadow-2xl sm:rounded-3xl"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/8 px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="font-mono text-[0.7rem] tracking-[0.16em] text-violet uppercase">{project.category}</p>
            <h2 id={titleId} className="mt-1 text-xl font-semibold text-fg sm:text-2xl">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 grid size-10 shrink-0 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.06] hover:text-fg"
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto overscroll-contain px-5 pt-5 pb-7 sm:px-7 sm:pt-6">
          <p className="text-base leading-relaxed text-fg sm:text-lg">{project.tagline}</p>

          {/* Gallery */}
          <figure className="mt-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-ink-850">
              {current ? (
                <ResponsiveImage
                  key={current.base}
                  image={current}
                  sizes="(min-width: 900px) 840px, 100vw"
                  eager
                  className="max-h-[56vh] w-full object-contain object-top"
                />
              ) : (
                <ProjectCover project={project} className="aspect-[16/7] sm:aspect-[16/5]" />
              )}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-ink-950/75 text-fg ring-1 ring-white/10 backdrop-blur transition hover:bg-ink-950"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-ink-950/75 text-fg ring-1 ring-white/10 backdrop-blur transition hover:bg-ink-950"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fg-subtle">
              {current ? (
                <>
                  <span>
                    {current.caption}
                    {images.length > 1 && (
                      <span className="ml-2 font-mono" aria-live="polite">
                        {index + 1} / {images.length}
                      </span>
                    )}
                  </span>
                  <span>{current.source === 'live demo' ? 'Captured from the live deployment' : 'Screenshot from the project repository'}</span>
                </>
              ) : (
                <span>No screenshots published yet — see the repository for setup instructions.</span>
              )}
            </figcaption>
            {images.length > 1 && (
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose screenshot">
                {images.map((img, i) => (
                  <button
                    key={img.base}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show screenshot ${i + 1}: ${img.caption ?? img.alt}`}
                    aria-pressed={i === index}
                    className={cn(
                      'relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition',
                      i === index ? 'border-violet' : 'border-white/10 opacity-60 hover:opacity-100',
                    )}
                  >
                    <img src={`${img.base}-640.webp`} alt="" width={96} height={56} loading="lazy" className="size-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </figure>

          {/* Problem / solution */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
              <h3 className="font-mono text-[0.7rem] tracking-[0.16em] text-fg-subtle uppercase">The problem</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fg-muted">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
              <h3 className="font-mono text-[0.7rem] tracking-[0.16em] text-fg-subtle uppercase">The solution</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fg-muted">{project.solution}</p>
            </div>
          </div>

          {/* Features */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-fg">Implemented features</h3>
            <ul className="mt-4 grid gap-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg-muted">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-violet/15 text-violet" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Stack + contribution */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-fg">Technology stack</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag className="text-[0.8125rem]">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-fg">My contribution</h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-muted">{project.contribution}</p>
            </div>
          </div>

          {project.note && (
            <p className="mt-6 flex gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-4 text-sm text-fg-muted">
              <Info size={16} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
              {project.note}
            </p>
          )}

          {/* Links */}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/8 pt-6">
            <ButtonLink
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              variant={project.live ? 'secondary' : 'primary'}
              icon={<GithubIcon size={17} />}
              iconPosition="start"
            >
              View source<span className="sr-only"> (opens in a new tab)</span>
            </ButtonLink>
            {project.live && (
              <ButtonLink href={project.live} target="_blank" rel="noopener noreferrer" icon={<ArrowUpRight size={17} />}>
                Live demo · {hostname(project.live)}
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            )}
          </div>
        </div>
      </m.div>
    </m.div>,
    document.body,
  )
}
