import type { ReactElement } from 'react'
import { HERO, PHOTOS } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { QRAccessSchematic } from '../components/QRAccessSchematic'
import { PhotoFigure } from '../components/PhotoFigure'

/**
 * Hero — full-bleed dark clinical field instrument: editorial display copy on
 * the left, genuine paramedic photograph edge-to-edge on the right, with a
 * white QR profile slab crossing the seam. No generated imagery, no cards grid.
 */
export function Hero(): ReactElement {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">EMERGENCY MEDICAL INFORMATION · QR ACCESS</p>
          <h1 className="hero__title" id="hero-title">
            {HERO.title}
          </h1>
          <p className="hero__paragraph">{HERO.paragraph}</p>
          <div className="hero__actions">
            <CommandButton href={HERO.ctaHref}>{HERO.ctaLabel}</CommandButton>
          </div>
          <QRAccessSchematic className="schematic--dark" />
        </div>

        <div className="hero__visual">
          <PhotoFigure photo={PHOTOS.heroParamedics} aspect="4 / 5" eager className="photo-figure--hero" />
          <div className="hero__slab" aria-label="Conceptual medical profile access">
            <span className="hero__slab-kicker">QR MEDICAL PROFILE · CONCEPT</span>
            <div className="hero__slab-body">
              <svg className="hero__qr" viewBox="0 0 88 88" role="img" aria-label="Conceptual QR finder pattern">
                <g fill="none" stroke="currentColor" strokeWidth="4">
                  <rect x="4" y="4" width="26" height="26" />
                  <rect x="11" y="11" width="12" height="12" />
                  <rect x="58" y="4" width="26" height="26" />
                  <rect x="65" y="11" width="12" height="12" />
                  <rect x="4" y="58" width="26" height="26" />
                  <rect x="11" y="65" width="12" height="12" />
                </g>
                <g fill="var(--bl-signal)">
                  <rect x="38" y="6" width="6" height="6" />
                  <rect x="48" y="16" width="6" height="6" />
                  <rect x="38" y="26" width="6" height="6" />
                  <rect x="38" y="40" width="16" height="6" />
                  <rect x="62" y="40" width="6" height="16" />
                  <rect x="38" y="58" width="6" height="6" />
                  <rect x="48" y="68" width="16" height="6" />
                  <rect x="72" y="58" width="6" height="6" />
                  <rect x="72" y="76" width="12" height="6" />
                </g>
              </svg>
              <dl className="hero__fields">
                <div><dt>Allergies</dt><dd>—</dd></div>
                <div><dt>Blood type</dt><dd>—</dd></div>
                <div><dt>Emergency contact</dt><dd>—</dd></div>
              </dl>
            </div>
            <span className="hero__slab-note">Conceptual schematic · no patient data</span>
          </div>
        </div>
      </div>
    </section>
  )
}
