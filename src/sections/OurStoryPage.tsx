import type { ReactElement } from 'react'
import { CONTACT, CONTACT_INTRO, OUR_JOURNEY, OUR_STORY_HERO, PHOTOS, WHY_BLOODLINE } from '../data/content'
import { PageShell } from '../components/PageShell'
import { PhotoFigure } from '../components/PhotoFigure'
import { ContactFooter } from './ContactFooter'

/**
 * Our Story page — exact published copy from bloodlinemedicaltech.com/our-story:
 * founding statement, OUR JOURNEY headings, and the published contact intro
 * with verified contact details. No invented copy and no non-functional form.
 */
export function OurStoryPage(): ReactElement {
  return (
    <PageShell currentPage="our-story">
      <main id="main-content">
        <section className="solutions-hero" id="top" aria-labelledby="story-hero-title">
          <div className="container solutions-hero__grid">
            <div className="solutions-hero__copy">
              <p className="solutions-hero__eyebrow">{OUR_STORY_HERO.eyebrow}</p>
              <h1 className="solutions-hero__title" id="story-hero-title">
                {OUR_STORY_HERO.title}
              </h1>
              {OUR_STORY_HERO.paragraphs.map((paragraph) => (
                <p className="solutions-hero__paragraph" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
            <PhotoFigure
              photo={PHOTOS.patientCareSA}
              aspect="4 / 3"
              eager
              className="solutions-hero__figure"
            />
          </div>
        </section>

        <section className="solutions" id="journey" aria-labelledby="journey-title">
          <div className="container">
            <div className="solutions__head">
              <h2 className="solutions__title" id="journey-title">
                {OUR_JOURNEY.title}
              </h2>
            </div>
            <div className="solution-bands">
              {OUR_JOURNEY.items.map((title, i) => (
                <article className="solution-band" key={title}>
                  <div className="solution-band__text">
                    <h3 className="solution-band__title">{title}</h3>
                    <p className="solution-band__blurb">{i === 0 ? OUR_STORY_HERO.paragraphs[1] : WHY_BLOODLINE.visionParagraph}</p>
                  </div>
                  <PhotoFigure
                    photo={i === 0 ? PHOTOS.heroParamedics : PHOTOS.emergencyDepartment}
                    aspect="16 / 10"
                    className="solution-band__figure"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-intro" id="contact-intro" aria-labelledby="contact-intro-title">
          <div className="container contact-intro__grid">
            <div>
              <h2 className="contact-intro__title" id="contact-intro-title">
                {CONTACT_INTRO.title}
              </h2>
              <p className="contact-intro__paragraph">{CONTACT_INTRO.paragraph}</p>
            </div>
            <div className="contact-intro__details">
              <h3 className="contact__label">Address</h3>
              <p className="contact__text">{CONTACT.address}</p>
              <p className="contact__text">
                <a className="contact-link" href={CONTACT.phoneHref}>
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="contact__text">
                <a className="contact-link" href={CONTACT.emailHref}>
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
    </PageShell>
  )
}
