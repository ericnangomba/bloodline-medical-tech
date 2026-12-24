import type { ReactElement } from 'react'
import { EMERGENCY_STEPS, MISSION, PHOTOS } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'

/**
 * Mission / Emergency access chain — editorial split with exact verified copy,
 * three sequential access steps and a genuine emergency-response photograph.
 */
export function Mission(): ReactElement {
  return (
    <section className="mission" id="mobile-healthcare" aria-labelledby="mission-title">
      <div className="container">
        <div className="mission__grid">
          <div className="mission__copy">
            <h2 className="mission__title" id="mission-title">{MISSION.title}</h2>
            <p className="mission__paragraph">{MISSION.paragraph}</p>
            <CommandButton href={MISSION.ctaHref}>{MISSION.ctaLabel}</CommandButton>
          </div>

          <div className="mission__chain">
            <p className="mission__chain-label">ACCESS CHAIN · EMERGENCY CARE</p>
            <ol className="chain">
              {EMERGENCY_STEPS.map((step) => (
                <li className="chain__step" key={step.title}>
                  <span className="chain__title">{step.title}</span>
                </li>
              ))}
            </ol>
            <PhotoFigure photo={PHOTOS.emergencyResponse} aspect="16 / 9" className="mission__photo" />
          </div>
        </div>
      </div>
    </section>
  )
}
