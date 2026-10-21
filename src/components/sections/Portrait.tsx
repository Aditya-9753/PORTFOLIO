import { GraduationCap, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'

/**
 * Hero portrait. Shows `profile.photo.src` when set; otherwise a designed monogram placeholder
 * (replace by adding a photo to /public/images and setting the path in src/data/profile.ts).
 */
export function Portrait() {
  const { photo } = profile

  return (
    <div className="relative">
      {/* Halo */}
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-[conic-gradient(from_200deg,rgb(139_92_246/0.35),rgb(56_189_248/0.25),rgb(99_102_241/0.15),rgb(139_92_246/0.35))] opacity-60 blur-3xl"
        aria-hidden="true"
      />

      {/* 1px frame with a slowly rotating light sweep */}
      <div className="relative overflow-hidden rounded-[2rem] bg-white/10 p-px">
        <div
          className="absolute -inset-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,rgb(167_139_250/0.95)_50deg,transparent_110deg,transparent_180deg,rgb(56_189_248/0.85)_230deg,transparent_290deg)]"
          aria-hidden="true"
        />
      <figure className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1px)] bg-ink-850">
        {photo.src ? (
          <img
            src={photo.src}
            alt={photo.alt}
            width={800}
            height={1000}
            fetchPriority="high"
            className="size-full object-cover object-[50%_25%]"
          />
        ) : (
          <div className="relative grid size-full place-items-center" role="img" aria-label="Aditya Tiwari monogram — profile photo placeholder">
            <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(circle_at_50%_45%,#000_20%,transparent_70%)]" aria-hidden="true" />
            <div className="absolute top-[18%] left-1/2 size-56 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.45),transparent)]" aria-hidden="true" />
            <div className="relative flex flex-col items-center" aria-hidden="true">
              <span className="text-gradient font-display text-[7.5rem] leading-none font-bold tracking-[-0.06em] sm:text-[8.5rem]">AT</span>
              <span className="mt-4 font-mono text-[0.7rem] tracking-[0.3em] text-fg-subtle uppercase">Aditya Tiwari</span>
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink-950/80 to-transparent" aria-hidden="true" />
      </figure>
      </div>

      {/* Floating detail cards (decorative; the same facts appear in About/Education) */}
      <div className="surface absolute -bottom-5 -left-3 flex animate-float items-center gap-3 rounded-2xl px-3.5 py-3 sm:-left-8" aria-hidden="true">
        <span className="grid size-9 place-items-center rounded-xl bg-violet/15 text-violet">
          <GraduationCap size={18} />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[0.8rem] font-medium text-fg">B.Tech, Computer Science</span>
          <span className="block text-[0.72rem] text-fg-subtle">ITM University · 2022–26</span>
        </span>
      </div>

      <div
        className="surface absolute top-6 -right-3 hidden animate-float rounded-2xl px-3.5 py-3 [animation-delay:-3.5s] sm:-right-6 sm:block"
        aria-hidden="true"
      >
        <span className="flex items-center gap-2 font-mono text-[0.72rem] text-fg-muted">
          <Sparkles size={13} className="text-cyan" />
          stack
        </span>
        <span className="mt-1.5 block font-mono text-[0.78rem] text-fg">
          React · TS · Node · FastAPI
        </span>
      </div>
    </div>
  )
}
