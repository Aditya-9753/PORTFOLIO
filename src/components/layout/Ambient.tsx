import { useEffect, useRef } from 'react'
import { AnimatePresence, m, useScroll, useSpring } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useScrolled } from '../../hooks/useScrolled'

/** Soft violet glow that trails the cursor. Desktop pointers only; skipped for reduced motion. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!fine || reduce || !el) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--cx', `${event.clientX}px`)
        el.style.setProperty('--cy', `${event.clientY}px`)
        el.style.opacity = '1'
      })
    }
    const onLeave = () => (el.style.opacity = '0')
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-700"
      style={{ background: 'radial-gradient(520px circle at var(--cx, 50%) var(--cy, 30%), rgb(139 92 246 / 0.07), transparent 65%)' }}
    />
  )
}

/** Thin gradient bar at the very top showing reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-accent-gradient fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
    />
  )
}

export function BackToTop() {
  const visible = useScrolled(900)
  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-4 bottom-4 z-40 grid size-11 place-items-center rounded-full border border-white/10 bg-ink-900/80 text-fg-muted shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur-xl transition-colors hover:border-violet/40 hover:text-fg sm:right-6 sm:bottom-6"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </m.a>
      )}
    </AnimatePresence>
  )
}
