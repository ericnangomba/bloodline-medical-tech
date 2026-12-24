import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SOLUTIONS, MOBILE_HEALTHCARE_ITEMS, INNOVATION_ROADMAP, PHOTO_CREDITS } from './content.ts'
import { solutionVisual } from './solutionVisuals.ts'
import { existsSync } from 'node:fs'

test('all published solutions have explicit subject-specific visual mapping', () => {
  for (const item of [...SOLUTIONS, ...MOBILE_HEALTHCARE_ITEMS, ...INNOVATION_ROADMAP]) {
    const visual = solutionVisual(item.title)
    if (visual.kind === 'photo') {
      assert.ok(existsSync('public' + visual.photo.src), visual.photo.src)
      assert.ok(PHOTO_CREDITS.some(photo => photo.id === visual.photo.id))
    }
  }
  assert.throws(() => solutionVisual('unmapped'), /Missing subject-specific visual/)
})
test('digital concepts are not misrepresented by unrelated photographs', () => {
  assert.deepEqual(solutionVisual('QR Medical Profile System'), {kind:'concept', concept:'qr'})
  assert.deepEqual(solutionVisual('Medical App Concept'), {kind:'concept', concept:'app'})
  assert.deepEqual(solutionVisual('AI-Driven Patient Safety Features'), {kind:'concept', concept:'ai'})
})
test('clinical monitoring, ambulance, blood transport and telemedicine match their subject', () => {
  for (const [name, src] of [
    ['Patient Safety Monitoring', 'vital-signs-monitor.jpg'],
    ['Patient Safety Features', 'vital-signs-monitor.jpg'],
    ['Emergency Blood Delivery Systems', 'blood-transport.jpg'],
    ['Medical Drone Technology', 'medical-delivery-drone.jpg'],
    ['Telemedicine Services', 'pharmacist-phone.jpg'],
    ['Mobile Emergency Unit', 'sa-er24-ambulance.jpg'],
    ['Smart Emergency Bracelet', 'smart-health-wristband.jpg'],
  ]) {
    const result = solutionVisual(name)
    assert.ok(result.kind === 'photo')
    assert.ok(result.photo.src.endsWith(src))
  }
})
