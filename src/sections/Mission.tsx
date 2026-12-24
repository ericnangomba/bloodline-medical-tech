import type { ReactElement } from 'react'
import { MISSION, PHOTOS } from '../data/content'
import { CommandButton } from '../components/CommandButton'
import { PhotoFigure } from '../components/PhotoFigure'
import { QrProfileGlyph, ProfessionalGlyph, EmergencyGlyph } from '../components/icons'

const steps = [
  { Icon: QrProfileGlyph, title: 'Patient / QR profile', copy: 'A digital medical profile with essential information.' },
  { Icon: ProfessionalGlyph, title: 'Healthcare professional / instant access', copy: 'A QR-enabled pathway to important details.' },
  { Icon: EmergencyGlyph, title: 'Critical information / during emergencies', copy: 'Supporting informed decisions when time matters.' },
]
export function Mission(): ReactElement {
  return <section className="mission" id="mission" aria-labelledby="mission-title">
    <div className="container">
      <div className="mission__grid" id="mobile-healthcare">
        <PhotoFigure photo={PHOTOS.heroParamedics} aspect="5 / 4" className="mission__photo" />
        <div className="mission__copy">
          <p className="eyebrow">01 / The human need</p>
          <h2 id="mission-title">{MISSION.title}</h2>
          <p>{MISSION.paragraph}</p>
          <CommandButton href={MISSION.ctaHref} variant="secondary">Learn about our solutions</CommandButton>
        </div>
      </div>
      <div className="mission__chain">
        <h3>Connecting care through technology</h3>
        <ol className="chain">
          {steps.map(({Icon, title, copy}) => <li className="chain__step" key={title}><Icon /><div><strong>{title}</strong><p>{copy}</p></div></li>)}
        </ol>
      </div>
    </div>
  </section>
}
