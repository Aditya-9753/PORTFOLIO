const tech = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'FastAPI',
  'Python',
  'MongoDB',
  'MySQL',
  'Tailwind CSS',
  'REST APIs',
  'JWT',
  'Docker',
  'Git',
  'Vercel',
]

/** Slow, endlessly scrolling strip of core technologies. Pauses on hover; static for reduced motion. */
export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {tech.map((t) => (
        <li key={t} className="flex items-center font-mono text-[0.8125rem] tracking-wide whitespace-nowrap text-fg-subtle">
          <span className="px-5 transition-colors hover:text-fg sm:px-7">{t}</span>
          <span className="size-1 rounded-full bg-violet/50" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="mask-fade-x group relative mt-16 overflow-hidden border-y border-white/6 py-4 sm:mt-20" role="group" aria-label="Core technologies">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
