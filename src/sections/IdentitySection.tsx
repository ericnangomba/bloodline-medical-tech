import type { ReactElement } from 'react'
import { MedicalIdentityShowcase } from '../components/MedicalIdentityShowcase'
import { CommandButton } from '../components/CommandButton'

export function IdentitySection(): ReactElement {
  return <section className="identity-section" id="medical-identity" aria-labelledby="identity-title">
    <div className="container identity-section__inner">
      <div className="identity-section__copy">
        <p className="eyebrow">Medical identity · product concept</p>
        <h2 id="identity-title">Critical information, designed around the person.</h2>
        <p>Explore the idea behind Bloodline’s QR-accessible medical identity, from a personal profile to the information a healthcare professional could review. The interactive example contains no patient data.</p>
        <CommandButton href="/?page=solutions" variant="secondary">Discover our technology</CommandButton>
      </div>
      <MedicalIdentityShowcase />
    </div>
  </section>
}
