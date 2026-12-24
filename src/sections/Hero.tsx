import type { ReactElement } from 'react'
import { HERO } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { MedicalIdentityShowcase } from '../components/MedicalIdentityShowcase'

export function Hero(): ReactElement {
  return <section className="hero" id="hero" aria-labelledby="hero-title">
    <div className="container hero__inner">
      <div className="hero__copy">
        <p className="eyebrow hero__eyebrow"><span aria-hidden="true" /> A vision for connected emergency care</p>
        <h1 id="hero-title">Healthcare information <span>when it matters most.</span></h1>
        <p className="hero__paragraph">Developing QR-accessible medical profiles to help emergency responders find critical patient information quickly, when every second counts.</p>
        <div className="hero__actions">
          <CommandButton href="/?page=solutions">Explore solutions</CommandButton>
          <CommandButton href="#contact" variant="secondary">Request a demo</CommandButton>
        </div>
        <a className="text-link" href={HERO.ctaHref}>Discover our mission <span aria-hidden="true">↓</span></a>
      </div>
      <MedicalIdentityShowcase />
    </div>
    <div className="hero__index"><div className="container hero__index-inner">
      <a href="/?page=solutions"><span>01</span> Medical identity <b aria-hidden="true">↗</b></a>
      <a href="/?page=mobile-healthcare"><span>02</span> Connected care <b aria-hidden="true">↗</b></a>
      <a href="/?page=innovation"><span>03</span> Future innovation <b aria-hidden="true">↗</b></a>
    </div></div>
  </section>
}
