import { m, useReducedMotion, type HTMLMotionProps } from 'motion/react'

type Tag = 'div' | 'li' | 'article'

interface RevealProps extends HTMLMotionProps<'div'> {
  as?: Tag
  delay?: number
  /** Vertical offset in px for the entrance. */
  y?: number
}

/** Fades and lifts its children in once, when they scroll into view. Renders statically for reduced-motion users. */
export function Reveal({ as = 'div', delay = 0, y = 24, children, ...props }: RevealProps) {
  const reduce = useReducedMotion()
  const Component = m[as] as typeof m.div
  return (
    <Component
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </Component>
  )
}
