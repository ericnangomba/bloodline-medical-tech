import type { ReactElement } from 'react'
import { CONTACT, CONTACT_SECTION, LEGAL, NAV_ITEMS } from '../data/content'
import { BrandLogo } from '../components/BrandLogo'
import { MailGlyph, PhoneGlyph, PinGlyph } from '../components/icons'

/**
 * Contact block & substantive footer — §3 row 8: surface bg, hairline top,
 * 4-column 12-col grid (4 / 3 / 3 / 2), bottom legal bar. No registration
 * number, no invented copyright claim, no map embed.
 */
export function ContactFooter(): ReactElement {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__head">
          <h2 className="t-section" id="contact-title">
            {CONTACT_SECTION.title}
          </h2>
        </div>

        <div className="contact__grid">
          <div className="contact__col contact__col--1">
            <BrandLogo className="brand-logo" />
            <a className="contact-link" href={CONTACT.websiteHref} target="_blank" rel="noopener noreferrer">
              {CONTACT.website}
            </a>
            <p className="t-small">{CONTACT_SECTION.previewLabel}</p>
          </div>

          <div className="contact__col contact__col--2">
            <h3 className="contact__label">Contact</h3>
            <p className="contact__text">
              <PinGlyph aria-hidden="true" style={{ display: 'inline-block', marginRight: 8 }} />
              {CONTACT.address}
            </p>
            <p className="contact__text">
              <PhoneGlyph aria-hidden="true" style={{ display: 'inline-block', marginRight: 8 }} />
              <a className="contact-link" href={CONTACT.phoneHref}>
                {CONTACT.phoneDisplay}
              </a>
            </p>
            <p className="contact__text">
              <MailGlyph aria-hidden="true" style={{ display: 'inline-block', marginRight: 8 }} />
              <a className="contact-link" href={CONTACT.emailHref}>
                {CONTACT.email}
              </a>
            </p>
          </div>

          <div className="contact__col contact__col--3">
            <h3 className="contact__label">{CONTACT_SECTION.onThisPageHeading}</h3>
            <ul className="contact__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact__col contact__col--4">
            <h3 className="contact__label">{CONTACT_SECTION.legalHeading}</h3>
            <ul className="contact__links">
              <li>
                <a
                  href={LEGAL.legalNotice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {LEGAL.legalNotice.label}
                </a>
              </li>
              <li>
                <a href={LEGAL.privacyPolicy.href} target="_blank" rel="noopener noreferrer">
                  {LEGAL.privacyPolicy.label}
                </a>
              </li>
            </ul>
            <p className="t-small">{LEGAL.popiaNote}</p>
          </div>
        </div>

        <div className="contact__bottom">
          <span>{CONTACT_SECTION.bottomBar}</span>
          <span>{CONTACT_SECTION.previewLabel}</span>
        </div>
      </div>
    </footer>
  )
}