import { ArrowUpRight, CircleAlert } from 'lucide-react'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { useGithubProfile } from '../../hooks/useGithubProfile'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'

function GithubStats() {
  const state = useGithubProfile(profile.github.handle)

  if (state.status === 'loading') {
    return (
      <div className="mt-6 grid grid-cols-2 gap-3" aria-busy="true" aria-label="Loading GitHub stats">
        {[0, 1].map((i) => (
          <div key={i} className="h-[4.25rem] animate-pulse rounded-xl bg-white/[0.04]" />
        ))}
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <p className="mt-6 flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-sm text-fg-muted">
        <CircleAlert size={16} className="shrink-0 text-fg-subtle" aria-hidden="true" />
        Live stats are unavailable right now — the profile link still works.
      </p>
    )
  }

  return (
    <dl className="mt-6 grid grid-cols-2 gap-3">
      <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
        <dt className="text-xs text-fg-subtle">Public repositories</dt>
        <dd className="mt-1 font-display text-2xl font-semibold text-fg">{state.data.publicRepos}</dd>
      </div>
      <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
        <dt className="text-xs text-fg-subtle">Featured on this site</dt>
        <dd className="mt-1 font-display text-2xl font-semibold text-fg">{projects.length}</dd>
      </div>
    </dl>
  )
}

export function Profiles() {
  return (
    <Section id="profiles">
      <SectionHeading
        id="profiles" index="07"
        eyebrow="GitHub & LinkedIn"
        title="Find me where the work lives."
        description="Source code for every project on this page is public on GitHub. LinkedIn has my professional history and updates."
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <a
            href={profile.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group surface ring-gradient-hover relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 transition-[border-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-violet/35 sm:p-8"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 size-60 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.2),transparent)]" aria-hidden="true" />
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/[0.06] text-fg ring-1 ring-white/10">
                <GithubIcon size={24} />
              </span>
              <ArrowUpRight size={20} className="text-fg-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-fg">GitHub</h3>
            <p className="mt-1 font-mono text-sm text-fg-muted">@{profile.github.handle}</p>
            <GithubStats />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <a
            href={profile.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group surface ring-gradient-hover relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 transition-[border-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-blue/35 sm:p-8"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 size-60 rounded-full bg-[radial-gradient(closest-side,rgb(59_130_246/0.2),transparent)]" aria-hidden="true" />
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#0a66c2]/20 text-[#5aa2f0] ring-1 ring-white/10">
                <LinkedinIcon size={22} />
              </span>
              <ArrowUpRight size={20} className="text-fg-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-fg">LinkedIn</h3>
            <p className="mt-1 text-sm break-all text-fg-muted">linkedin.com/in/{profile.linkedin.handle}</p>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-fg-muted">
              Connect for roles in frontend, full-stack or AI application development — I'm happy to talk about any of the projects here.
            </p>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </Section>
  )
}
