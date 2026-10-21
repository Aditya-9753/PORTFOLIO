import { m, type Variants } from 'motion/react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { ButtonLink } from '../ui/Button'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Portrait } from './Portrait'
import { TechMarquee } from './TechMarquee'

const ease = [0.16, 1, 0.3, 1] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}
/** Headline rises out of a clipping mask. */
const line: Variants = {
  hidden: { y: '35%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: 1.1, ease } },
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-36">
      {/* Background: grid + slowly drifting aurora glows */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]" />
        <div className="absolute -top-48 left-[20%] h-[34rem] w-[48rem] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.24),transparent)]" />
        <div className="absolute top-24 -right-32 h-[30rem] w-[30rem] animate-aurora-slow rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.14),transparent)]" />
        <div className="absolute top-[45%] -left-40 h-[26rem] w-[26rem] animate-aurora-slow rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.12),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-ink-950" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-12 lg:px-8">
        <m.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <m.a
            variants={item}
            href={profile.currentRole.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mb-7 inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] py-1.5 pr-3.5 pl-2 text-[0.8125rem] text-fg-muted backdrop-blur transition hover:border-violet/40 hover:text-fg sm:rounded-full"
          >
            <span className="relative grid size-5 shrink-0 place-items-center">
              <span className="size-2 animate-pulse-dot rounded-full bg-success" />
            </span>
            <span className="text-left">
              Currently <span className="text-fg">{profile.currentRole.title}</span> at{' '}
              <span className="text-fg">{profile.currentRole.company}</span>
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </m.a>

          <h1 id="hero-title" className="font-display">
            <m.span variants={item} className="mb-4 block text-lg font-medium tracking-tight text-fg-muted sm:text-xl">
              {profile.name} <span className="text-fg-subtle">—</span> Full-Stack Developer
            </m.span>
            <span className="block overflow-hidden pb-[0.14em] text-[clamp(2.3rem,1rem+4.4vw,3.9rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-fg">
              <m.span variants={line} className="block">
                Building Modern Web Experiences with <span className="text-gradient">React, TypeScript&nbsp;&amp;&nbsp;AI.</span>
              </m.span>
            </span>
          </h1>

          <m.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {profile.subheadline}
          </m.p>

          {/* Phones: primary action full width, the other two side by side. */}
          <m.div variants={item} className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <ButtonLink href="#projects" size="lg" icon={<ArrowRight size={18} />} className="col-span-2">
              View Projects
            </ButtonLink>
            <ButtonLink
              href={profile.resume.href}
              download={profile.resume.fileName}
              variant="secondary"
              size="lg"
              icon={<Download size={17} />}
              iconPosition="start"
              className="max-sm:px-3"
            >
              <span className="sm:hidden">Resume</span>
              <span className="max-sm:hidden">Download Resume</span>
            </ButtonLink>
            <ButtonLink
              href="#contact"
              variant="ghost"
              size="lg"
              icon={<Mail size={17} />}
              iconPosition="start"
              className="max-sm:border max-sm:border-white/12 max-sm:px-3"
            >
              Contact Me
            </ButtonLink>
          </m.div>

          <m.ul variants={item} className="mt-8 flex items-center gap-2 sm:mt-10" aria-label="Social profiles">
            <li>
              <a
                href={profile.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
              >
                <GithubIcon size={18} />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li aria-hidden="true" className="h-4 w-px bg-white/10" />
            <li>
              <a
                href={profile.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
              >
                <LinkedinIcon size={17} />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </m.ul>
        </m.div>

        <m.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          className="mx-auto w-full max-w-[17rem] sm:max-w-sm lg:mr-0 lg:max-w-[23rem]"
        >
          <Portrait />
        </m.div>
      </div>

      <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.9 }}>
        <TechMarquee />
      </m.div>
    </section>
  )
}
