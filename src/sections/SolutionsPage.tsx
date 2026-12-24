import type { ReactElement } from 'react'
import {
  FAQ_SECTION,
  PHOTOS,
  SOLUTIONS,
  SOLUTIONS_FAQS,
  SOLUTIONS_HERO,
  SOLUTIONS_SECTION,
} from '../data/content'
import { PageShell } from '../components/PageShell'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'
import { SolutionGrid } from '../components/SolutionGrid'
import { ContactFooter } from './ContactFooter'

/**
 * Solutions page — exact published copy from bloodlinemedicaltech.com/solutions:
 * statement hero, six editorial solution bands with genuine photographs,
 * and an accessible FAQ accordion with published answers. No numbered items.
 */
export function SolutionsPage(): ReactElement {
  return (
    <PageShell currentPage="solutions">
      <main id="main-content">
        <section className="solutions-hero" id="top" aria-labelledby="solutions-hero-title">
          <div className="container solutions-hero__grid">
            <div className="solutions-hero__copy">
              <p className="solutions-hero__eyebrow">{SOLUTIONS_HERO.eyebrow}</p>
              <h1 className="solutions-hero__title" id="solutions-hero-title">
                {SOLUTIONS_HERO.title}
              </h1>
              <p className="solutions-hero__paragraph">{SOLUTIONS_HERO.paragraph}</p>
              <CommandButton href={SOLUTIONS_HERO.ctaHref}>{SOLUTIONS_HERO.ctaLabel}</CommandButton>
            </div>
            <PhotoFigure
              photo={PHOTOS.vitalSignsMonitor}
              aspect="4 / 3"
              eager
              className="solutions-hero__figure"
            />
          </div>
        </section>

        <section className="solutions" id="solutions-list" aria-labelledby="solutions-title">
          <div className="container">
            <div className="solutions__head">
              <h2 className="solutions__title" id="solutions-title">
                {SOLUTIONS_SECTION.title}
              </h2>
              <p className="solutions__caption">{SOLUTIONS_SECTION.caption}</p>
            </div>

            <SolutionGrid items={SOLUTIONS} />
          </div>
        </section>

        <section className="faq" id="faqs" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <div className="faq__head">
              <h2 className="faq__title" id="faq-title">
                {FAQ_SECTION.title}
              </h2>
            </div>
            <div className="faq__list">
              {SOLUTIONS_FAQS.map((item) => (
                <details className="faq__item" key={item.question}>
                  <summary className="faq__question">{item.question}</summary>
                  <p className="faq__answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
    </PageShell>
  )
}
