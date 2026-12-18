import { Container } from '../layout/PageGrid'
import { pivot } from '../../data/pivot'
import { sectionIds } from '../../data/site'

export function PivotSection() {
  return (
    <section
      id={sectionIds.pivot}
      data-section
      className="bg-brand-white pb-16 pt-16 md:py-24 lg:py-32"
    >
      <Container>
        <h2
          data-reveal
          className="text-center font-display text-[clamp(28px,4.2vw,52px)] font-bold leading-[1.3] text-brand-green"
        >
          {pivot.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="text-brand-purple">{pivot.accent}</span>
          {pivot.suffix}
        </h2>
      </Container>
    </section>
  )
}
