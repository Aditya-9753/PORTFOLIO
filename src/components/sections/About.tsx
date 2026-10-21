import { Briefcase, GraduationCap, Rocket, ShieldCheck, Sparkles, Waypoints } from 'lucide-react'
import { profile } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'

const focusAreas = [
  { icon: Sparkles, label: 'React & TypeScript interfaces' },
  { icon: Waypoints, label: 'REST API integration' },
  { icon: ShieldCheck, label: 'Authentication & access control' },
  { icon: Rocket, label: 'Deployment on Vercel, Netlify & Render' },
]

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="about" index="01"
            eyebrow="About"
            title={
              <>
                Interfaces that hold up <span className="text-gradient">when real data arrives.</span>
              </>
            }
          />
          <Reveal className="space-y-5 text-base leading-[1.8] text-fg-muted sm:text-[1.0625rem]">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-24">
          <dl className="surface divide-y divide-white/6 rounded-[var(--radius-card)]">
            <div className="flex gap-4 p-5 sm:p-6">
              <dt className="sr-only">Current role</dt>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet/12 text-violet" aria-hidden="true">
                <Briefcase size={18} />
              </span>
              <dd>
                <span className="block text-xs tracking-wide text-fg-subtle uppercase">Now</span>
                <span className="mt-1 block font-medium text-fg">{profile.currentRole.title}</span>
                <span className="block text-sm text-fg-muted">{profile.currentRole.company} · Remote</span>
              </dd>
            </div>
            <div className="flex gap-4 p-5 sm:p-6">
              <dt className="sr-only">Education</dt>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue/12 text-blue" aria-hidden="true">
                <GraduationCap size={18} />
              </span>
              <dd>
                <span className="block text-xs tracking-wide text-fg-subtle uppercase">Education</span>
                <span className="mt-1 block font-medium text-fg">B.Tech in Computer Science</span>
                <span className="block text-sm text-fg-muted">ITM University, Gwalior · 2022 – 2026</span>
              </dd>
            </div>
            <div className="p-5 sm:p-6">
              <dt className="text-xs tracking-wide text-fg-subtle uppercase">Focus areas</dt>
              <dd className="mt-3">
                <ul className="grid gap-2.5">
                  {focusAreas.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3 text-sm text-fg-muted">
                      <Icon size={16} className="shrink-0 text-cyan" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
