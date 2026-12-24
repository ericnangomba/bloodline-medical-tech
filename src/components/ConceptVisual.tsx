import type { ReactElement } from 'react'
import type { ConceptKind } from '../data/solutionVisuals'
import { QrFinderGlyph, PatientSafetyGlyph, ProfessionalGlyph, MailGlyph } from './icons'

export function ProfilePreview(): ReactElement {
  return <div className="profile-preview">
    <div className="profile-preview__top"><span className="concept-cross" aria-hidden="true">+</span><span>Emergency medical profile</span></div>
    <div className="profile-preview__body">
      <div className="profile-preview__qr" aria-hidden="true"><QrFinderGlyph /></div>
      <dl><div><dt>Allergies</dt><dd>—</dd></div><div><dt>Blood type</dt><dd>—</dd></div><div><dt>Emergency contact</dt><dd>—</dd></div></dl>
    </div>
    <span className="profile-preview__note">Illustrative concept · not a scannable code</span>
  </div>
}

export function ConceptVisual({ kind }: { kind: ConceptKind }): ReactElement {
  return <figure className={`concept-figure concept-figure--${kind}`}>
    <div className="concept-figure__art">
      {kind === 'qr' ? <ProfilePreview /> : kind === 'app' ? <div className="concept-phone">
        <span className="concept-phone__notch" aria-hidden="true" />
        <div className="concept-phone__screen">
          <span className="concept-phone__brand">Bloodline</span>
          <strong>My healthcare</strong>
          <div className="concept-phone__row"><ProfessionalGlyph /><span>Appointments</span></div>
          <div className="concept-phone__row"><MailGlyph /><span>Secure messages</span></div>
          <div className="concept-phone__row"><QrFinderGlyph /><span>Medical profile</span></div>
        </div>
      </div> : <div className="concept-ai">
        <div className="concept-ai__signal"><PatientSafetyGlyph /><span>Patient safety</span></div>
        <svg viewBox="0 0 200 54" aria-hidden="true"><path d="M0 30h35l12-16 15 30 18-24h33l11-15 15 38 12-13h49" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/></svg>
        <div className="concept-ai__row"><span>Signal review</span><span>Clinical assessment</span></div>
      </div>}
    </div>
    <figcaption className="concept-figure__caption">Concept illustration · not a live product or patient record</figcaption>
  </figure>
}
