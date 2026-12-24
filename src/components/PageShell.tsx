import { useCallback, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react'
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

interface PageShellProps {
  pageLabel: string
  children: ReactNode
}

/** Shared shell: skip link, preview label, utility bar, sticky header, drawer. */
export function PageShell({ pageLabel, children }: PageShellProps): ReactElement {
  const [menuOpen, setMenuOpen] = useState(false)
  const onMenuOpen = useCallback(() => setMenuOpen((open) => !open), [])
  const onDrawerClose = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div role="note" style={previewBannerStyle}>
        Preview — not release-approved · Bloodline Medical Tech {pageLabel} · 2026-12-23
      </div>
      <UtilityBar />
      <StickyHeader menuOpen={menuOpen} onMenuOpen={onMenuOpen} />
      <MobileDrawer open={menuOpen} onClose={onDrawerClose} />
      {children}
    </>
  )
}
