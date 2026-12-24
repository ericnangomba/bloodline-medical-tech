import type { ReactElement } from 'react'
import { SOLUTIONS, SOLUTIONS_SECTION, SOLUTION_PHOTOS } from '../data/content'
import { PhotoFigure } from '../components/PhotoFigure'
import { photoFor } from '../data/photoFor'

/**
 * Six alternating editorial bands — exact published solution copy, each paired
 * with a genuine documentary photograph tied to that concept. No ledger grid,
 * no card boxes, no numbered-tile template.
 */
export function Solutions(): ReactElement {
  return (
    <section className="solutions" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <div className="solutions__head">
          <h2 className="solutions__title" id="solutions-title">{SOLUTIONS_SECTION.title}</h2>
          <p className="solutions__caption">{SOLUTIONS_SECTION.caption}</p>
        </div>

        <div className="solution-bands">
          {SOLUTIONS.map((solution, i) => (
            <article className="solution-band" key={solution.title}>
              <div className="solution-band__text">
                <h3 className="solution-band__title">{solution.title}</h3>
                <p className="solution-band__blurb">{solution.blurb}</p>
              </div>
              <PhotoFigure
                photo={photoFor(SOLUTION_PHOTOS, i)}
                aspect="16 / 10"
                className="solution-band__figure"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
