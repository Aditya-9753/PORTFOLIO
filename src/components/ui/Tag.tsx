import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/8 bg-white/[0.04] px-2.5 py-1 text-xs leading-none font-medium text-fg-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}
