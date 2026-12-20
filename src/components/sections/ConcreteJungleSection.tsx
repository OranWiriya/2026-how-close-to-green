import { PageGrid } from '../layout/PageGrid'
import { ConcretePixelMap } from '../ui/ConcretePixelMap'
import { LineBreakText } from '../ui/LineBreakText'
import { RichText } from '../ui/RichText'
import { concrete } from '../../data/concrete'
import { sectionIds } from '../../data/site'

export function ConcreteJungleSection() {
  return (
    <section id={sectionIds.concrete} data-section className="bg-brand-white pb-6 pt-4">
      <div data-concrete-intro-stage className="relative">
        <div
          data-concrete-panel
          className="relative w-full bg-brand-green px-4 py-12 text-brand-white md:px-8 md:py-16 lg:mx-16 lg:flex lg:min-h-svh lg:w-auto lg:flex-col lg:px-16 lg:py-20"
        >
          <div data-concrete-content className="lg:relative lg:flex-1">
            {/* Heading stays at the top of the panel */}
            <div data-concrete-heading>
              <h2 className="font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.18] text-brand-white">
                <LineBreakText lines={concrete.heading} />
              </h2>
            </div>

            {/* Paragraphs (left) + pixel artwork (right), vertically centred on desktop */}
            <div
              data-concrete-center
              className="lg:absolute lg:inset-0 lg:flex lg:items-center"
            >
              <PageGrid className="lg:w-full lg:items-center">
                <div
                  data-reveal
                  className="flex flex-col gap-6 md:col-span-4"
                >
                  <div className="flex flex-col gap-6 lg:grid lg:gap-0">
                    {concrete.paragraphs.map((paragraph, index) => (
                      <div
                        key={paragraph}
                        data-concrete-item
                        className="lg:col-start-1 lg:row-start-1 lg:self-center"
                      >

                        <p className="text-[16px] leading-[1.75] text-brand-white/[0.94] md:text-[20px]">
                          <RichText
                            text={paragraph}
                            highlightClassName={
                              index === 0
                                ? "highlight-light-green concrete-stat"
                                : "highlight-light-green"
                            }
                          />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  data-concrete-pixel
                  data-reveal
                  aria-hidden="true"
                  className="hidden md:col-span-4 md:flex md:justify-end"
                >
                  <ConcretePixelMap className="h-auto w-full md:max-w-[480px] lg:max-w-none" />
                </div>
              </PageGrid>
            </div>

            {/* Callout overlay: appears at the centre of the screen after the text leaves */}
            <div className="lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center">
              <div
                data-concrete-callout
                data-reveal
                className="mx-auto mt-16 max-w-[860px] text-center lg:mt-0"
              >
                <p className="text-[22px] leading-[1.5] text-brand-white md:text-[32px] lg:text-[48px]">
                  {concrete.callout.map((line, index) => (
                    <span key={line}>
                      <RichText
                        text={line}
                        highlightClassName="highlight-light-green concrete-stat concrete-stat--callout"
                      />
                      {index < concrete.callout.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
