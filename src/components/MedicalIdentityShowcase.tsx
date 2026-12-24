import { useState, type ReactElement } from 'react'
import { QrFinderGlyph, ProfessionalGlyph, PatientSafetyGlyph } from './icons'

const views = [
  { label: 'Medical ID', title: 'Emergency medical ID', subtitle: 'Illustrative personal medical profile', rows: [['Allergies', 'Example information'], ['Medication', 'Example information'], ['Emergency contact', 'Example contact']] },
  { label: 'Responder view', title: 'Critical information', subtitle: 'Illustrative view after a scan', rows: [['Medical history', 'Example information'], ['Allergies', 'Example information'], ['Emergency contact', 'Example contact']] },
  { label: 'Care handover', title: 'Care handover', subtitle: 'Illustrative care team information', rows: [['Profile details', 'For review'], ['Medical information', 'For review'], ['Clinical assessment', 'By care professional']] },
] as const

export function MedicalIdentityShowcase(): ReactElement {
  const [selected, setSelected] = useState(0)
  const view = views[selected]
  return <div className="identity-showcase">
    <div className="identity-showcase__top"><span><i /> BLOODLINE / MEDICAL ID</span><span>PRODUCT CONCEPT</span></div>
    <div className="identity-showcase__stage">
      <div className="identity-showcase__orbit" aria-hidden="true" />
      <div className="medical-id-card" aria-hidden="true">
        <div className="medical-id-card__brand">BLOODLINE<span>MEDICAL TECH</span></div>
        <div className="medical-id-card__title">Medical identity</div>
        <div className="medical-id-card__qr"><QrFinderGlyph /></div>
        <div className="medical-id-card__footer">EMERGENCY ACCESS <span>CONCEPT</span></div>
      </div>
      <div className="identity-device">
        <div className="identity-device__camera" aria-hidden="true" />
        <div className="identity-device__screen" aria-live="polite">
          <div className="identity-device__brand"><span className="identity-device__mark"><PatientSafetyGlyph /></span><span>Bloodline <small>MEDICAL TECH</small></span></div>
          <div className="identity-device__tag">SAMPLE / NO PATIENT DATA</div>
          <h2>{view.title}</h2>
          <p>{view.subtitle}</p>
          <div className="identity-device__profile"><ProfessionalGlyph /><div><strong>Sample profile</strong><small>Illustration only</small></div></div>
          <dl>{view.rows.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          <span className="identity-device__foot">Not for clinical use</span>
        </div>
      </div>
      <div className="identity-showcase__stage-label" aria-hidden="true">01 / CONNECTED CARE</div>
    </div>
    <div className="identity-showcase__controls" role="group" aria-label="Medical ID concept views">
      {views.map((item,i)=><button key={item.label} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>0{i+1}</span>{item.label}</button>)}
    </div>
    <p className="identity-showcase__note">Interactive illustration. No live record, clinical service or scannable code.</p>
  </div>
}
