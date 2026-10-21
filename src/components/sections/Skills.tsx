import { skillGroups } from '../../data/skills'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'

/** Bento layout for 7 groups on a 3-column grid: rows of 1+2, 2+1, 1+1+1. */
const span: Record<string, string> = {
  frontend: 'lg:col-span-2',
  backend: 'lg:col-span-2',
  ai: 'sm:col-span-2 lg:col-span-1',
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills" index="02"
        eyebrow="Technical skills"
        title="The tools I build with."
        description="Grouped by where they sit in the stack — everything here appears in my work experience or public repositories."
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = group.icon
          return (
            <Reveal
              as="li"
              key={group.id}
              delay={(i % 3) * 0.06}
              className={cn(
                'group surface ring-gradient-hover relative flex flex-col overflow-hidden rounded-[var(--radius-card)] p-6 transition-[border-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-violet/30',
                span[group.id],
              )}
            >
              <div
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.18),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="mb-5 flex items-center gap-3.5">
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-violet/20 to-cyan/10 text-violet ring-1 ring-white/8"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="text-[1.0625rem] font-semibold text-fg">{group.title}</h3>
                  <p className="text-sm text-fg-subtle">{group.description}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-[0.8125rem] text-fg-muted transition-colors group-hover:border-white/12 group-hover:text-fg"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
