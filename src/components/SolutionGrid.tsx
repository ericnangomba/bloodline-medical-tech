import type { ReactElement } from 'react'
import type { Solution } from '../data/content'
import { solutionVisual } from '../data/solutionVisuals'
import { ConceptVisual } from './ConceptVisual'
import { PhotoFigure } from './PhotoFigure'

export function SolutionGrid({ items, roadmap = false }: { items: readonly Solution[]; roadmap?: boolean }): ReactElement {
  return <div className={`solution-grid${roadmap ? ' solution-grid--roadmap' : ''}`}>
    {items.map((item) => {
      const visual = solutionVisual(item.title)
      return <article className="solution-card" key={item.title}>
        {visual.kind === 'concept'
          ? <ConceptVisual kind={visual.concept} />
          : <PhotoFigure photo={visual.photo} aspect="16 / 10" subject={visual.note} position={visual.position} fit={visual.fit} />}
        <div className="solution-card__body">
          {roadmap && <p className="eyebrow solution-card__eyebrow">Future development</p>}
          <h3>{item.title}</h3>
          <p>{item.blurb}</p>
        </div>
      </article>
    })}
  </div>
}
