import type { ReactElement } from 'react'
import { CTA_BAND } from '../data/content'
import { CommandButton } from '../components/CommandButton'

/** CTA band — solid clinical green, white display type, no gradient. */
export function CtaBand(): ReactElement {
  return (
    <section className="cta" id="our-story" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <div className="cta__text">
          <h2 className="cta__title" id="cta-title">{CTA_BAND.title}</h2>
          <p className="cta__paragraph">{CTA_BAND.paragraph}</p>
        </div>
        <div className="cta__action">
          <CommandButton href={CTA_BAND.ctaHref}>{CTA_BAND.ctaLabel}</CommandButton>
        </div>
      </div>
    </section>
  )
}
