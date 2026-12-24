import { PHOTOS, type GenuinePhoto } from './content.ts'

export type ConceptKind = 'qr' | 'app' | 'ai'
export type SolutionVisual =
  | { kind: 'photo'; photo: GenuinePhoto; note?: string; position?: string; fit?: 'contain' | 'cover' }
  | { kind: 'concept'; concept: ConceptKind }

/** Match by title, never by array index or unrelated fallback image. */
export const SOLUTION_VISUALS: Readonly<Record<string, SolutionVisual>> = {
  'QR Medical Profile System': { kind: 'concept', concept: 'qr' },
  'Medical App Concept': { kind: 'concept', concept: 'app' },
  'Smart Emergency Bracelet': { kind: 'photo', photo: PHOTOS.medicalAlertBracelet, position: 'center 25%', fit: 'contain', note: 'Medical identification bracelet · reference photograph' },
  'Patient Safety Features': { kind: 'photo', photo: PHOTOS.vitalSignsMonitor },
  'Patient Safety Monitoring': { kind: 'photo', photo: PHOTOS.vitalSignsMonitor },
  'Mobile Emergency Unit': { kind: 'photo', photo: PHOTOS.emergencyResponse, position: 'center 55%' },
  'Telemedicine Services': { kind: 'photo', photo: PHOTOS.phoneConsultation, position: 'center 40%' },
  'Community Healthcare': { kind: 'photo', photo: PHOTOS.emergencyDepartment },
  'Medical Drone Technology': { kind: 'photo', photo: PHOTOS.medicalDrone, note: 'Medical logistics reference · future concept' },
  'Emergency Blood Delivery Systems': { kind: 'photo', photo: PHOTOS.bloodTransport, note: 'Blood transport equipment · reference photograph' },
  'Rural Healthcare Support Solutions': { kind: 'photo', photo: PHOTOS.emergencyDepartment },
  'AI-Driven Patient Safety Features': { kind: 'concept', concept: 'ai' },
}

export function solutionVisual(title: string): SolutionVisual {
  const visual = SOLUTION_VISUALS[title]
  if (!visual) throw new Error(`Missing subject-specific visual for "${title}"`)
  return visual
}
