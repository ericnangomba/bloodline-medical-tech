import type { ReactElement } from 'react'
import { CONTACT } from '../data/content'

/**
 * UtilityBar — §3 row 1: 36px tall, ink background, dark-muted mono 12px.
 * Left: phone + email. Right: address + website. Only verified details.
 * Address is hidden below 900px; email keeps a min-width:0 ellipsis so the
 * bar never overflows at 320px.
 */
export function UtilityBar(): ReactElement {
  return (
    <div className="utility-bar">
      <div className="container utility-bar__inner">
        <div className="utility-bar__group utility-bar__group--left">
          <a href={CONTACT.phoneHref} className="contact-link">
            {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.emailHref} className="utility-bar__email">
            {CONTACT.email}
          </a>
        </div>
        <div className="utility-bar__group utility-bar__group--right">
          <span className="utility-bar__address">{CONTACT.address}</span>
          <a href={CONTACT.websiteHref} className="contact-link" target="_blank" rel="noopener noreferrer">
            {CONTACT.website}
          </a>
        </div>
      </div>
    </div>
  )
}