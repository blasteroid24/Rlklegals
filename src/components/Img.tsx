import { IMAGES, type ImageName } from '../data'

type Props = {
  name: ImageName
  alt: string
  sizes?: string
  className?: string
  priority?: boolean
}

/** Responsive WebP image with intrinsic dimensions to avoid layout shift. */
export function Img({ name, alt, sizes = '100vw', className, priority = false }: Props) {
  const { w, h, widths } = IMAGES[name]
  const src = (width: number) => `/images/${name}-${width}.webp`
  const fallback = widths.find((x) => x >= 1280) ?? widths[widths.length - 1]

  return (
    <img
      src={src(fallback)}
      srcSet={widths.map((x) => `${src(x)} ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={className}
    />
  )
}
