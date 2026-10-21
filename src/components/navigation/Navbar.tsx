import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Download, Menu, X } from 'lucide-react'
import { navigation, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useDialog } from '../../hooks/useDialog'
import { useScrolled } from '../../hooks/useScrolled'
import { cn, scrollToSection } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

const sectionIds = navigation.map((n) => n.id)

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])

  useDialog(open, panelRef, close)

  // Close the mobile menu if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only rounded-full bg-ink-800 px-4 py-2 text-sm text-fg focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>

      <div
        className={cn(
          'mx-auto mt-3 flex h-14 w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between rounded-full px-3 pl-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 sm:mt-4 sm:w-[calc(100%-3rem)] sm:pl-5',
          scrolled
            ? 'border border-white/8 bg-ink-900/75 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.8)] backdrop-blur-xl'
            : 'border border-transparent',
        )}
      >
        <a href="#top" className="group flex items-center gap-2.5 rounded-full" aria-label={`${profile.name} — back to top`}>
          <span className="grid size-8 place-items-center rounded-[10px] bg-ink-800 ring-1 ring-white/10 transition group-hover:ring-violet/50">
            <span className="text-gradient font-display text-[0.8rem] font-bold tracking-tight">AT</span>
          </span>
          <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold tracking-tight text-fg">
            Aditya<span className="text-fg-subtle"> Tiwari</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-2.5 py-2 text-sm transition-colors lg:px-3.5',
                      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                        transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ButtonLink
            href={profile.resume.href}
            download={profile.resume.fileName}
            variant="secondary"
            size="sm"
            icon={<Download size={15} />}
            iconPosition="start"
            className="max-lg:hidden"
          >
            Resume
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-full text-fg transition hover:bg-white/[0.06] md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <m.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="surface absolute inset-x-3 top-3 rounded-3xl p-4 pb-5"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-3 flex items-center justify-between pl-2">
                <span className="font-display text-sm font-semibold text-fg">Menu</span>
                <button
                  type="button"
                  onClick={close}
                  className="grid size-10 place-items-center rounded-full text-fg transition hover:bg-white/[0.06]"
                  aria-label="Close menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile">
                <ul className="grid gap-1">
                  {navigation.map((item, i) => (
                    <m.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.035, duration: 0.3 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => {
                          event.preventDefault()
                          close()
                          // Wait for the scroll lock to be released before scrolling.
                          requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(item.id)))
                        }}
                        aria-current={active === item.id ? 'true' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-3 py-3 text-base transition-colors',
                          active === item.id ? 'bg-white/[0.06] text-fg' : 'text-fg-muted hover:bg-white/[0.04] hover:text-fg',
                        )}
                      >
                        {item.label}
                        <span className="font-mono text-[0.7rem] text-fg-subtle">0{i + 1}</span>
                      </a>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 flex items-center gap-2 border-t border-white/8 pt-4">
                <ButtonLink
                  href={profile.resume.href}
                  download={profile.resume.fileName}
                  size="md"
                  icon={<Download size={16} />}
                  iconPosition="start"
                  className="flex-1"
                  onClick={close}
                >
                  Download Resume
                </ButtonLink>
                <a
                  href={profile.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-fg-muted transition hover:text-fg"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={profile.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-fg-muted transition hover:text-fg"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
