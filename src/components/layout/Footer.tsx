import { ArrowUp, Mail } from 'lucide-react'
import { navigation, profile } from '../../data/profile'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/6">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-2.5 rounded-lg">
              <span className="grid size-9 place-items-center rounded-[11px] bg-ink-800 ring-1 ring-white/10">
                <span className="text-gradient font-display text-sm font-bold">AT</span>
              </span>
              <span className="font-display font-semibold text-fg">{profile.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">{profile.title}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-3">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-fg-muted transition hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-6 border-t border-white/6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-fg-subtle">
            © {year} {profile.name}. Built with React, TypeScript & Tailwind CSS.
          </p>
          <div className="flex items-center gap-1">
            <a
              href={`mailto:${profile.email}`}
              className="grid size-10 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
              aria-label={`Email ${profile.email}`}
            >
              <Mail size={18} aria-hidden="true" />
            </a>
            <a
              href={profile.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={profile.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedinIcon size={17} />
            </a>
            <span className="mx-2 h-5 w-px bg-white/10" aria-hidden="true" />
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-fg-muted transition hover:bg-white/[0.05] hover:text-fg"
            >
              Back to top
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
