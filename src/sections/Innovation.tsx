import type { ReactElement } from 'react'
import { INNOVATION, PHOTO_CREDITS, PHOTOS } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'

/**
 * Innovation — dark instrumentation band with the exact published statement,
 * one full-width genuine field photograph and a complete credit/licence index
 * for every photograph on the page.
 */
export function Innovation(): ReactElement {
  return (
    <section className="innovation" id="innovation" aria-labelledby="innovation-title">
      <div className="container">
        <div className="innovation__head">
          <div className="innovation__eyebrow">
            <p className="eyebrow">03 / What comes next</p><h2 className="innovation__title" id="innovation-title">{INNOVATION.title}</h2>
          </div>
          <div><p className="innovation__statement">{INNOVATION.statement}</p><CommandButton href="/?page=innovation">Explore innovation</CommandButton></div>
        </div>

        <PhotoFigure photo={PHOTOS.medicalDrone} aspect="16 / 9" position="center 60%" className="innovation__wide" />

        <details className="credits">
          <summary>Photography and image credits</summary>
          <p className="credits__note">{INNOVATION.note}</p>
          <ul className="credits__list">
            {PHOTO_CREDITS.map((photo) => (
              <li key={photo.id}>
                <span>{photo.subject}</span>
                <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer">
                  {photo.credit} · {photo.licence}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}
