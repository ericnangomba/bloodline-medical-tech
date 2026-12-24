import { useEffect, useRef, type ReactElement } from 'react'
import { CONTACT, NAV_ITEMS, type NavItemId } from '../data/content'
import { CloseGlyph } from '../components/icons'
import { BrandLogo } from '../components/BrandLogo'

/**
 * MobileDrawer — §4: trigger ≥44×44, aria-expanded/aria-controls, slides from
 * right (max 320px), 48px unnumbered items, footer repeats
 * phone + email, focus trap, Escape closes, body scroll lock,
 * focus returns to the trigger.
 */
interface MobileDrawerProps {
  currentPage: NavItemId
  open: boolean
  onClose: () => void
}

export function MobileDrawer({ currentPage, open, onClose }: MobileDrawerProps): ReactElement {
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  return (
    <>
      <button
        type="button"
        className="drawer-backdrop"
        aria-label="Close menu"
        onClick={onClose}
        tabIndex={-1}
        hidden={!open}
      />
      <div
        id="mobile-nav"
        className="mobile-drawer"
        data-open={open ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        ref={panelRef}
        hidden={!open}
      >
        <div className="mobile-drawer__head">
          <BrandLogo className="brand-logo" />
          <button
            type="button"
            className="mobile-drawer__close"
            aria-label="Close menu"
            onClick={onClose}
            ref={closeRef}
          >
            <CloseGlyph />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  className={item.id === 'request-demo' ? 'mobile-drawer__item mobile-drawer__item--cta' : 'mobile-drawer__item'}
                  href={item.href}
                  onClick={onClose}
                  aria-current={item.id === currentPage ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-drawer__foot">
          <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          <a href={CONTACT.emailHref}>{CONTACT.email}</a>
        </div>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {open ? 'Menu opened' : 'Menu closed'}
      </span>
    </>
  )
}