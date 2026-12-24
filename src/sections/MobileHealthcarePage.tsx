import type { ReactElement } from 'react'
import {
  MOBILE_HEALTHCARE_HERO,
  MOBILE_HEALTHCARE_ITEMS,
  MOBILE_HEALTHCARE_SECTION,
  PHOTOS,
  WHY_BLOODLINE,
} from '../data/content'
import { PageShell } from '../components/PageShell'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'
import { SolutionGrid } from '../components/SolutionGrid'
import { ContactFooter } from './ContactFooter'

/**
 * Mobile Healthcare page — exact published copy from
 * bloodlinemedicaltech.com/mobile-healthcare: statement hero, six technology
 * bands with genuine photographs, and the "Why Bloodline Matters / Our Vision"
 * statement. No numbered items.
 */
export function MobileHealthcarePage(): ReactElement {
  return (
    <PageShell currentPage="mobile-healthcare">
      <main id="main-content">
        <section className="solutions-hero" id="top" aria-labelledby="mobile-hero-title">
          <div className="container solutions-hero__grid">
            <div className="solutions-hero__copy">
              <p className="solutions-hero__eyebrow">{MOBILE_HEALTHCARE_HERO.eyebrow}</p>
              <h1 className="solutions-hero__title" id="mobile-hero-title">
                {MOBILE_HEALTHCARE_HERO.title}
              </h1>
              <p className="solutions-hero__paragraph">{MOBILE_HEALTHCARE_HERO.paragraph}</p>
              <CommandButton href={MOBILE_HEALTHCARE_HERO.ctaHref}>
                {MOBILE_HEALTHCARE_HERO.ctaLabel}
              </CommandButton>
            </div>
            <PhotoFigure
              photo={PHOTOS.emergencyResponse}
              aspect="4 / 3"
              eager
              className="solutions-hero__figure"
            />
          </div>
        </section>

        <section className="solutions" id="technology" aria-labelledby="technology-title">
          <div className="container">
            <div className="solutions__head">
              <h2 className="solutions__title" id="technology-title">
                {MOBILE_HEALTHCARE_SECTION.title}
              </h2>
            </div>

            <SolutionGrid items={MOBILE_HEALTHCARE_ITEMS} />
          </div>
        </section>

        <section className="vision" id="why-bloodline" aria-labelledby="vision-title">
          <div className="container vision__grid">
            <div className="vision__head">
              <h2 className="vision__title" id="vision-title">
                {WHY_BLOODLINE.title}
              </h2>
            </div>
            <div className="vision__body">
              <h3 className="vision__subtitle">{WHY_BLOODLINE.visionTitle}</h3>
              <p className="vision__paragraph">{WHY_BLOODLINE.visionParagraph}</p>
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
    </PageShell>
  )
}
