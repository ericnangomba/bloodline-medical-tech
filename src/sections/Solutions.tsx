import type { ReactElement } from 'react'
import { SOLUTIONS, SOLUTIONS_SECTION } from '../data/content'
import { SolutionGrid } from '../components/SolutionGrid'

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
          <div><p className="eyebrow">02 / The technology</p><h2 className="solutions__title" id="solutions-title">{SOLUTIONS_SECTION.title}</h2></div>
          <p className="solutions__caption">{SOLUTIONS_SECTION.caption}</p>
        </div>

        <SolutionGrid items={SOLUTIONS} />
      </div>
    </section>
  )
}
