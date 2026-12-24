import type { ReactElement } from 'react'
import { PageShell } from './components/PageShell'
import { Hero } from './sections/Hero'
import { Mission } from './sections/Mission'
import { Solutions } from './sections/Solutions'
import { Innovation } from './sections/Innovation'
import { CtaBand } from './sections/CtaBand'
import { ContactFooter } from './sections/ContactFooter'
import { SolutionsPage } from './sections/SolutionsPage'
import { InnovationPage } from './sections/InnovationPage'
import { MobileHealthcarePage } from './sections/MobileHealthcarePage'
import { OurStoryPage } from './sections/OurStoryPage'

/** App — root route renders the landing page; sibling HTML files render the
 * published Solutions, Innovation, Mobile Healthcare and Our Story pages.
 * Milestone 1 has no backend, forms or patient data. */
export function App(): ReactElement {
  const path = window.location.pathname

  if (path.endsWith('/solutions.html')) return <SolutionsPage />
  if (path.endsWith('/innovation.html')) return <InnovationPage />
  if (path.endsWith('/mobile-healthcare.html')) return <MobileHealthcarePage />
  if (path.endsWith('/our-story.html')) return <OurStoryPage />

  return (
    <PageShell pageLabel="landing page">
      <main id="main-content">
        <Hero />
        <Mission />
        <Solutions />
        <Innovation />
        <CtaBand />
      </main>
      <ContactFooter />
    </PageShell>
  )
}
