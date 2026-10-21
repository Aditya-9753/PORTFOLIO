import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg' | 'sm'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[translate,scale,background-color,border-color,box-shadow,color] duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 select-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent-gradient text-white shadow-[0_8px_30px_-8px_rgb(124_92_246/0.65)] hover:shadow-[0_12px_40px_-8px_rgb(99_102_241/0.85)] hover:-translate-y-0.5',
  secondary:
    'border border-white/12 bg-white/[0.04] text-fg backdrop-blur hover:border-violet/50 hover:bg-white/[0.08] hover:-translate-y-0.5',
  ghost: 'text-fg-muted hover:text-fg hover:bg-white/[0.05]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-12 px-6 text-[0.9375rem] sm:h-[3.25rem] sm:px-7',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  children: ReactNode
}

function Content({ icon, iconPosition = 'end', children }: Pick<CommonProps, 'icon' | 'iconPosition' | 'children'>) {
  return (
    <>
      {icon && iconPosition === 'start' && <span className="shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'end' && (
        <span className="shrink-0 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  )
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition,
  className,
  children,
  ...props
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </a>
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition,
  className,
  children,
  type = 'button',
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </button>
  )
}
