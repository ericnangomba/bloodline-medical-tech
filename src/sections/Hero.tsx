import type { ReactElement } from 'react'
import { HERO, PHOTOS } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'

export function Hero(): ReactElement {
  return <section className="hero" id="hero" aria-labelledby="hero-title">
    <div className="container hero__inner">
      <div className="hero__copy">
        <p className="eyebrow hero__eyebrow">Digital healthcare · emergency response</p>
        <h1 id="hero-title">Healthcare information <span>when it matters most.</span></h1>
        <p className="hero__paragraph">Developing QR-accessible medical profiles to help emergency responders find critical patient information quickly, when every second counts.</p>
        <div className="hero__actions">
          <CommandButton href="/?page=solutions">Explore solutions</CommandButton>
          <CommandButton href="#contact" variant="secondary">Request a demo</CommandButton>
        </div>
        <a className="text-link" href={HERO.ctaHref}>Discover our mission <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero__photo">
        <PhotoFigure photo={PHOTOS.emergencyCareHero} eager aspect="4 / 3" position="center 49%" className="hero__photo-figure" />
      </div>
    </div>
    <div className="hero__index"><div className="container hero__index-inner">
      <a href="/?page=solutions">Medical identity</a>
      <a href="/?page=mobile-healthcare">Connected care</a>
      <a href="/?page=innovation">Future innovation</a>
    </div></div>
  </section>
}
