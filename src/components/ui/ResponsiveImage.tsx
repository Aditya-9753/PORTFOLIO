import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import type { ProjectImage } from '../../types'
import { cn, srcSet } from '../../lib/utils'

interface ResponsiveImageProps {
  image: ProjectImage
  sizes: string
  className?: string
  eager?: boolean
}

/** WebP screenshot with srcset, intrinsic dimensions (no layout shift), lazy loading and a broken-image fallback. */
export function ResponsiveImage({ image, sizes, className, eager = false }: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-2 bg-ink-800 text-fg-subtle', className)} role="img" aria-label={image.alt}>
        <ImageOff size={22} aria-hidden="true" />
        <span className="text-xs">Preview unavailable</span>
      </div>
    )
  }

  return (
    <img
      src={`${image.base}-1280.webp`}
      srcSet={srcSet(image.base)}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
