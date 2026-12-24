import { useCallback, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import { NAV_ITEMS, type NavItemId } from '../data/content'
import { UtilityBar } from './UtilityBar'
import { StickyHeader } from './StickyHeader'
import { MobileDrawer } from './MobileDrawer'

const previewBannerStyle: CSSProperties = {
  background: 'var(--bl-accent-100)',
  borderBottom: '1px solid var(--bl-accent-200)',
  color: 'var(--bl-accent-hover)',
  fontFamily: 'var(--bl-font-mono)',
  fontSize: 'var(--bl-mono-readout)',
  letterSpacing: '0.04em',
  padding: '8px var(--bl-gutter)',
  textAlign: 'center',
}

/** Exact header label for the current page, never a lowercase slug. */
function pageName(id: NavItemId): string {
  return NAV_ITEMS.find((item) => item.id === id)?.label ?? 'Home'
}

interface PageShellProps {
  currentPage: NavItemId
  children: ReactNode
}

/** Shared shell: skip link, preview label, utility bar, sticky header, drawer. */
export function PageShell({ currentPage, children }: PageShellProps): ReactElement {
  const [menuOpen, setMenuOpen] = useState(false)
  const onMenuOpen = useCallback(() => setMenuOpen((open) => !open), [])
  const onDrawerClose = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div role="note" style={previewBannerStyle}>
        Preview — not release-approved · Bloodline Medical Tech · {pageName(currentPage)} · 2026-12-23
      </div>
      <UtilityBar />
      <StickyHeader currentPage={currentPage} menuOpen={menuOpen} onMenuOpen={onMenuOpen} />
      <MobileDrawer currentPage={currentPage} open={menuOpen} onClose={onDrawerClose} />
      {children}
    </>
  )
}
