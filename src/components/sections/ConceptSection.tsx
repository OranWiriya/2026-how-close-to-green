import { Container, PageGrid } from '../layout/PageGrid'
import { LineBreakText } from '../ui/LineBreakText'
import { concept, conceptCircleFills } from '../../data/concept'
import { sectionIds } from '../../data/site'

export function ConceptSection() {
  return (
    <section
      id={sectionIds.concept}
      data-section
      className="bg-brand-white pb-16 pt-16 lg:pb-16 lg:pt-32"
    >
      <Container>
        <PageGrid className="items-center">
          {/* Left column (4 cols): editorial concept explanation */}
          <div data-reveal className="flex flex-col gap-6 md:col-span-4 lg:pr-6">
            <h2 className="font-display text-[clamp(22px,2.5vw,28px)] font-semibold leading-[1.38] text-brand-dark">
              <LineBreakText lines={concept.heading} />
            </h2>

            <div className="flex flex-col gap-4 text-[15px] leading-[1.75] text-brand-dark/[0.88] md:text-[16px]">
              {concept.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right column (4 cols): circle packing diagram */}
          <div data-reveal className="w-full md:col-span-4">
            <div
              role="img"
              aria-label={concept.diagramAriaLabel}
              className="flex aspect-[1/1.05] w-full items-center justify-center border-2 border-brand-dark bg-brand-white p-4"
            >
              <svg
                data-concept-circles
                viewBox="0 0 400 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="block h-full w-full"
              >
                {concept.circles.map((circle) => (
                  <circle
                    key={`${circle.cx}-${circle.cy}-${circle.r}`}
                    className="concept-circle"
                    cx={circle.cx}
                    cy={circle.cy}
                    r={circle.r}
                    fill={conceptCircleFills[circle.tone]}
                  />
                ))}
              </svg>
            </div>
          </div>
        </PageGrid>
      </Container>
    </section>
  )
}
