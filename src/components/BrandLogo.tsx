import { PHOTOS } from '../data/content'

/** BrandLogo — verified company logo (not a generated image). */
export function BrandLogo({ className }: { className?: string }): React.ReactElement {
  return (
    <img
      className={className}
      src={PHOTOS.logo.src}
      alt={PHOTOS.logo.alt}
      width={PHOTOS.logo.width}
      height={PHOTOS.logo.height}
      decoding="async"
      draggable={false}
    />
  )
}
