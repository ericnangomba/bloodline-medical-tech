import { useEffect, useRef, type ReactElement } from 'react'
import { NAV_ITEMS } from '../data/content'
import { CloseGlyph, MenuGlyph } from '../components/icons'
import { BrandLogo } from '../components/BrandLogo'

/**
 * StickyHeader — §2: 72px desktop / 64px mobile, surface bg, hairline bottom,
 * sticky top 0 z-index 40, logo col 4, nav col 8, drawer trigger <1024px.
 * On scroll >8px header adds the hairline; height never shifts.
 */
interface StickyHeaderProps {
  menuOpen: boolean
  onMenuOpen: () => void
}

export function StickyHeader({ menuOpen, onMenuOpen }: StickyHeaderProps): ReactElement {
  const headerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!headerRef.current) return
    const onScroll = (): void => {
      const el = headerRef.current
      if (!el) return
      const header = el
      const threshold = 8
      const previous = header.dataset.scrollState
      const current = window.scrollY > threshold ? 'scrolled' : 'idle'
      if (previous !== current) {
        header.dataset.scrollState = current
        const classes = ['site-header__inner']
        if (current === 'scrolled') {
          classes.push('site-header__inner--scrolled')
        } else {
          classes.splice(classes.indexOf('site-header__inner--scrolled'), 1)
        }
        header.className = classes.filter(Boolean).join(' ')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container site-header__inner">
        <a className="brand-link" href="/" aria-label="Bloodline Medical Tech — home">
          <BrandLogo className="brand-logo" />
        </a>
        <nav className="primary-nav" aria-label="Primary">
          <ul className="primary-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={onMenuOpen}
        >
          {menuOpen ? <CloseGlyph /> : <MenuGlyph />}
        </button>
      </div>
    </header>
  )
}