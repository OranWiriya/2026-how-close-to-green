import { cn } from '../../lib/cn'
import { Container, PageGrid } from '../layout/PageGrid'
import { LineBreakText } from '../ui/LineBreakText'
import { RichText } from '../ui/RichText'
import { concrete, concretePixelPattern } from '../../data/concrete'
import { sectionIds } from '../../data/site'

const pixelToneClasses = [
  'bg-brand-white/[0.08]',
  'bg-brand-light/[0.22]',
  'bg-brand-dark/[0.28]',
] as const

export function ConcreteJungleSection() {
  return (
    <section id={sectionIds.concrete} data-section className="bg-brand-white pb-6 pt-4">
      <Container>
        <div className="bg-brand-green px-6 py-12 text-brand-white md:px-12 md:py-16 lg:px-16 lg:py-20">
          <PageGrid className="items-start">
            {/* Left column (4 cols): heading + statistics copy */}
            <div data-reveal className="flex flex-col gap-6 md:col-span-4">
              <h2 className="font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.18] text-brand-white">
                <LineBreakText lines={concrete.heading} />
              </h2>

              <div className="flex flex-col gap-4 text-[15px] leading-[1.75] text-brand-white/[0.94] md:text-[16px]">
                {concrete.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} highlightClassName="highlight-light-green" />
                  </p>
                ))}
              </div>
            </div>

            {/* Right column (4 cols): decorative urban-to-green pixel grid */}
            <div
              data-reveal
              aria-hidden="true"
              className="hidden md:col-span-4 md:flex md:justify-end md:pt-2"
            >
              <div className="grid w-full max-w-[380px] grid-cols-8 gap-1.5">
                {concretePixelPattern.map((shade, index) => (
                  <div
                    key={index}
                    className={cn('aspect-square w-full', pixelToneClasses[shade])}
                  />
                ))}
              </div>
            </div>
          </PageGrid>

          {/* Bottom centered callout quote */}
          <div data-reveal className="mx-auto mt-16 max-w-[680px] text-center lg:mt-32">
            <p className="text-[clamp(20px,2.6vw,28px)] leading-[1.5] text-brand-white">
              {concrete.callout.map((line, index) => (
                <span key={line}>
                  <RichText text={line} highlightClassName="highlight-light-green" />
                  {index < concrete.callout.length - 1 ? <br /> : null}
                </span>
              ))}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
