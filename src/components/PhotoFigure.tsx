import type { ReactElement } from 'react'
import type { GenuinePhoto } from '../data/content'

interface PhotoFigureProps {
  photo: GenuinePhoto
  className?: string
  eager?: boolean
  aspect?: string
  showCredit?: boolean
  subject?: string
  position?: string
  fit?: 'contain' | 'cover'
}

/** Genuine documentary photograph with exact source attribution and licence. */
export function PhotoFigure({
  photo,
  className = '',
  eager = false,
  aspect = '16 / 10',
  showCredit = true,
  subject,
  position,
  fit = 'cover',
}: PhotoFigureProps): ReactElement {
  return (
    <figure className={['photo-figure', className].filter(Boolean).join(' ')}>
      <span className="photo-figure__crop" style={{ aspectRatio: aspect }}>
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          style={{ objectPosition: position, objectFit: fit }}
        />
      </span>
      {showCredit ? (
        <figcaption className="photo-figure__credit">
          <span>{subject ?? photo.subject}</span>
          <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer">
            {photo.credit} · {photo.licence}
          </a>
        </figcaption>
      ) : null}
    </figure>
  )
}
