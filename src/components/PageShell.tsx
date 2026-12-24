import { useCallback, useEffect, useState, type ReactElement, type ReactNode } from 'react'
import { type NavItemId } from '../data/content'
import { UtilityBar } from './UtilityBar'
import { StickyHeader } from './StickyHeader'
import { MobileDrawer } from './MobileDrawer'

export function PageShell({ currentPage, children }: { currentPage: NavItemId; children: ReactNode }): ReactElement {
  const [menuOpen, setMenuOpen] = useState(false)
  const onMenuOpen = useCallback(() => setMenuOpen((open) => !open), [])
  const onDrawerClose = useCallback(() => setMenuOpen(false), [])
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1060px)')
    const closeOnDesktop = () => { if (query.matches) setMenuOpen(false) }
    query.addEventListener('change', closeOnDesktop)
    return () => query.removeEventListener('change', closeOnDesktop)
  }, [])
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <UtilityBar />
    <StickyHeader currentPage={currentPage} menuOpen={menuOpen} onMenuOpen={onMenuOpen} />
    <MobileDrawer currentPage={currentPage} open={menuOpen} onClose={onDrawerClose} />
    {children}
  </>
}
