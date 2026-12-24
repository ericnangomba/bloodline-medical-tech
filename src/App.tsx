import { useEffect, useState, type ReactElement } from 'react'
import { NAV_ITEMS } from './data/content'
import { resolvePage } from './data/routing'
import { PageShell } from './components/PageShell'
import { Hero } from './sections/Hero'
import { Mission } from './sections/Mission'
import { IdentitySection } from './sections/IdentitySection'
import { Solutions } from './sections/Solutions'
import { Innovation } from './sections/Innovation'
import { CtaBand } from './sections/CtaBand'
import { ContactFooter } from './sections/ContactFooter'
import { SolutionsPage } from './sections/SolutionsPage'
import { InnovationPage } from './sections/InnovationPage'
import { MobileHealthcarePage } from './sections/MobileHealthcarePage'
import { OurStoryPage } from './sections/OurStoryPage'

/** Root query navigation and legacy document paths share the same page renderer.
 * This review remains frontend-only: no backend, forms or patient data. */
export function App(): ReactElement {
  const readLocation = () => ({ page: resolvePage(window.location.pathname, window.location.search), hash: window.location.hash, navigated: false })
  const [location, setLocation] = useState(readLocation)
  const { page } = location

  useEffect(() => {
    const onPopState = () => setLocation({ ...readLocation(), navigated: true })
    const onNavigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!(target instanceof HTMLAnchorElement) || target.target || target.hasAttribute('download')) return
      const href = target.getAttribute('href')
      // Local section links (#mission, #solutions-list, etc.) use native anchor navigation.
      if (!href?.startsWith('/') || href.startsWith('//')) return
      const url = new URL(target.href)
      if (url.origin !== window.location.origin || url.pathname !== '/') return
      event.preventDefault()
      // Render inside this document rather than trusting the hosting wrapper to
      // navigate to another .html file. The query remains a shareable/reloadable link.
      try { window.history.pushState(null, '', url.pathname + url.search + url.hash) } catch { /* Embedded review can still switch pages. */ }
      setLocation({ page: resolvePage(url.pathname, url.search), hash: url.hash, navigated: true })
    }
    window.addEventListener('popstate', onPopState)
    document.addEventListener('click', onNavigate)
    return () => {
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('click', onNavigate)
    }
  }, [])

  useEffect(() => {
    const label = NAV_ITEMS.find(item => item.id === page)?.label
    document.title = page === 'home' ? 'Bloodline Medical Tech' : `${label} | Bloodline Medical Tech`
    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1))
        if (target) target.scrollIntoView({ block: 'start' })
      } else if (location.navigated) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        const main = document.getElementById('main-content')
        if (main) { main.tabIndex = -1; main.focus({ preventScroll: true }) }
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [location, page])

  if (page === 'solutions') return <SolutionsPage />
  if (page === 'innovation') return <InnovationPage />
  if (page === 'mobile-healthcare') return <MobileHealthcarePage />
  if (page === 'our-story') return <OurStoryPage />

  return (
    <PageShell currentPage="home">
      <main id="main-content">
        <Hero />
        <Mission />
        <IdentitySection />
        <Solutions />
        <Innovation />
        <CtaBand />
      </main>
      <ContactFooter />
    </PageShell>
  )
}
