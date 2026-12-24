import type { ReactElement } from 'react'
import { HERO, PHOTOS } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'
import { ProfilePreview } from '../components/ConceptVisual'

export function Hero(): ReactElement {
  return <section className="hero" id="hero" aria-labelledby="hero-title">
    <div className="container hero__inner">
      <div className="hero__copy">
        <p className="eyebrow hero__eyebrow"><span aria-hidden="true" /> Digital healthcare · emergency response</p>
        <h1 id="hero-title">Healthcare information <span>when it matters most.</span></h1>
        <p className="hero__paragraph">{HERO.paragraph}</p>
        <div className="hero__actions">
          <CommandButton href="/?page=solutions">Explore solutions</CommandButton>
          <CommandButton href="#contact" variant="secondary">Request a demo</CommandButton>
        </div>
        <a className="text-link" href={HERO.ctaHref}>Discover our mission <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero__visual">
        <PhotoFigure photo={PHOTOS.heroParamedics} aspect="5 / 4" eager className="photo-figure--hero" position="46% center" />
        <div className="hero__profile"><ProfilePreview /></div>
      </div>
    </div>
  </section>
}
