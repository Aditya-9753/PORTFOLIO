import type { Project } from '../../types'
import { cn } from '../../lib/utils'

const accents: Record<Project['accent'], { glow: string; text: string }> = {
  violet: { glow: 'rgb(139 92 246 / 0.45)', text: 'from-violet to-indigo' },
  blue: { glow: 'rgb(59 130 246 / 0.45)', text: 'from-blue to-cyan' },
  cyan: { glow: 'rgb(56 189 248 / 0.4)', text: 'from-cyan to-blue' },
  indigo: { glow: 'rgb(99 102 241 / 0.45)', text: 'from-indigo to-violet' },
}

/** "AI Resume Analyzer" → "RA", "StreakFlow" → "SF" — skips generic leading words. */
function monogram(name: string): string {
  const words = name.replace(/[^A-Za-z\s-]/g, '').split(/[\s-]+/).filter((w) => w && !['AI', 'First'].includes(w))
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  const caps = name.match(/[A-Z]/g) ?? []
  return (caps.length >= 2 ? caps.slice(0, 2).join('') : name.slice(0, 2)).toUpperCase()
}

/**
 * Generated cover for projects without a screenshot. Purely typographic — it never imitates a UI,
 * so it can't be mistaken for a real screenshot. The project name is shown in the card body.
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const accent = accents[project.accent]
  return (
    <div className={cn('relative isolate overflow-hidden bg-ink-850', className)} aria-hidden="true">
      <div className="bg-grid absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      <div
        className="absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{ background: `radial-gradient(closest-side, ${accent.glow}, transparent)` }}
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 p-6">
        <span className={cn('bg-linear-to-br bg-clip-text font-display text-6xl leading-none font-bold tracking-[-0.05em] text-transparent', accent.text)}>
          {monogram(project.name)}
        </span>
        <span className="max-w-full truncate font-mono text-[0.7rem] tracking-wide text-fg-subtle">
          {project.stack.slice(0, 3).join(' · ')}
        </span>
      </div>
    </div>
  )
}
