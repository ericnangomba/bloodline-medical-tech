import type { ReactElement } from 'react'
import {
  DIGITAL_HEALTH_INNOVATION,
  FUTURE_TECHNOLOGY_ROADMAP,
  INNOVATION_CLOSING,
  INNOVATION_HERO,
  INNOVATION_ROADMAP,
  INNOVATION_ROADMAP_SECTION,
  PHOTO_CREDITS,
  PHOTOS,
} from '../data/content'
import { PageShell } from '../components/PageShell'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'
import { SolutionGrid } from '../components/SolutionGrid'
import { ContactFooter } from './ContactFooter'

/**
 * Innovation page — exact published copy from bloodlinemedicaltech.com/innovation:
 * statement hero, future innovation roadmap, future technology / digital health
 * statements, closing statement and full genuine photograph credit index.
 * No numbered items.
 */
export function InnovationPage(): ReactElement {
  return (
    <PageShell currentPage="innovation">
      <main id="main-content">
        <section className="solutions-hero" id="top" aria-labelledby="innovation-hero-title">
          <div className="container solutions-hero__grid">
            <div className="solutions-hero__copy">
              <p className="solutions-hero__eyebrow">Innovation &amp; future technology</p>
              <h1 className="solutions-hero__title" id="innovation-hero-title">
                {INNOVATION_HERO.title}
              </h1>
              <p className="solutions-hero__paragraph">{INNOVATION_HERO.paragraph}</p>
              <CommandButton href={INNOVATION_HERO.ctaHref}>{INNOVATION_HERO.ctaLabel}</CommandButton>
            </div>
            <PhotoFigure
              photo={PHOTOS.medicalDrone}
              aspect="4 / 3"
              position="center 60%"
              eager
              className="solutions-hero__figure"
            />
          </div>
        </section>

        <section className="solutions" id="roadmap" aria-labelledby="roadmap-title">
          <div className="container">
            <div className="solutions__head">
              <h2 className="solutions__title" id="roadmap-title">
                {INNOVATION_ROADMAP_SECTION.title}
              </h2>
            </div>

            <SolutionGrid items={INNOVATION_ROADMAP} roadmap />
          </div>
        </section>

        <section className="statements" aria-label="Future technology and digital health innovation">
          <div className="container statements__grid">
            <article className="statements__item">
              <h2 className="statements__title">{FUTURE_TECHNOLOGY_ROADMAP.title}</h2>
              <p className="statements__paragraph">{FUTURE_TECHNOLOGY_ROADMAP.paragraph}</p>
            </article>
            <article className="statements__item">
              <h2 className="statements__title">{DIGITAL_HEALTH_INNOVATION.title}</h2>
              <p className="statements__paragraph">{DIGITAL_HEALTH_INNOVATION.paragraph}</p>
            </article>
          </div>
        </section>

        <section className="innovation" id="innovation" aria-labelledby="innovation-title">
          <div className="container">
            <div className="innovation__head">
              <div className="innovation__eyebrow">
                <p className="innovation__eyebrow-text">{INNOVATION_CLOSING.eyebrow}</p>
                <h2 className="innovation__title" id="innovation-title">
                  {INNOVATION_CLOSING.title}
                </h2>
              </div>
              <p className="innovation__statement">{INNOVATION_CLOSING.paragraph}</p>
            </div>

            <PhotoFigure photo={PHOTOS.vitalSignsMonitor} aspect="21 / 9" className="innovation__wide" />

            <details className="credits">
          <summary>Photography and image credits</summary>
              <p className="credits__note">
                Licensed reference photographs with photographer and licence attribution.
              </p>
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
      </main>
      <ContactFooter />
    </PageShell>
  )
}
