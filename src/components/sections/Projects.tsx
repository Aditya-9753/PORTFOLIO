import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { featuredProjects, otherProjects, projects } from '../../data/projects'
import { profile } from '../../data/profile'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectModal } from '../projects/ProjectModal'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'
import { GithubIcon } from '../ui/BrandIcons'

const PARAM = 'project'

function slugFromUrl(): string | null {
  const slug = new URLSearchParams(window.location.search).get(PARAM)
  return slug && projects.some((p) => p.slug === slug) ? slug : null
}

/** Keep the open project in the URL (?project=slug) so a details view can be shared or bookmarked. */
function writeSlugToUrl(slug: string | null) {
  const url = new URL(window.location.href)
  if (slug) url.searchParams.set(PARAM, slug)
  else url.searchParams.delete(PARAM)
  history.replaceState(history.state, '', url)
}

export function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(slugFromUrl)
  const project = projects.find((p) => p.slug === openSlug)

  const open = useCallback((slug: string) => {
    setOpenSlug(slug)
    writeSlugToUrl(slug)
  }, [])

  const close = useCallback(() => {
    setOpenSlug(null)
    writeSlugToUrl(null)
  }, [])

  // A shared ?project= link should land on the projects section behind the dialog.
  useEffect(() => {
    if (slugFromUrl()) document.getElementById('projects')?.scrollIntoView()
  }, [])

  const [hero, ...rest] = featuredProjects

  return (
    <Section id="projects">
      <SectionHeading
        id="projects" index="03"
        eyebrow="Featured projects"
        title={
          <>
            Selected work, <span className="text-gradient">verified from source.</span>
          </>
        }
        description="Each project links to its repository. Screenshots come from the repo or the live deployment, and every feature listed is implemented in the code."
      />

      <div className="grid gap-5">
        <Reveal className="min-w-0">
          <ProjectCard project={hero} onOpen={open} variant="hero" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full min-w-0">
              <ProjectCard project={p} onOpen={open} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-20 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl font-semibold text-fg sm:text-[1.75rem]">More projects</h3>
          <p className="mt-2 text-fg-muted">AI applications, real-time systems and full-stack platforms.</p>
        </div>
        <a
          href={`${profile.github.href}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full px-1 py-1 text-sm font-medium text-fg-muted transition hover:text-fg"
        >
          <GithubIcon size={16} />
          All repositories
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Reveal>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 0.06} className="h-full min-w-0">
            <ProjectCard project={p} onOpen={open} variant="compact" />
          </Reveal>
        ))}
      </ul>

      <AnimatePresence>{project && <ProjectModal key={project.slug} project={project} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
