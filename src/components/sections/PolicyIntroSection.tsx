import { User } from 'lucide-react'
import { Container, PageGrid } from '../layout/PageGrid'
import { ImageSlot } from '../ui/ImageSlot'
import { LineBreakText } from '../ui/LineBreakText'
import { RichText } from '../ui/RichText'
import { policyIntro } from '../../data/policyIntro'
import { sectionIds } from '../../data/site'

export function PolicyIntroSection() {
  return (
    <section
      id={sectionIds.policyIntro}
      data-section
      data-policy-intro
      className="relative overflow-hidden bg-brand-white pb-12 pt-16 lg:pb-16 lg:pt-32"
    >
      <Container>
        <PageGrid>
          {/* Centered editorial copy (middle 4 cols on desktop) */}
          <div
            data-policy-copy
            className="relative z-10 text-center md:col-span-4 lg:col-span-4 lg:col-start-3"
          >
            <h2
              data-reveal
              data-policy-part
              className="font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.18] text-brand-green"
            >
              <LineBreakText lines={policyIntro.heading} />
            </h2>

            <div className="mt-6 flex flex-col gap-4 text-[15px] leading-[1.75] text-brand-dark/90 md:text-[16px]">
              {policyIntro.paragraphs.map((paragraph) => (
                <p key={paragraph} data-reveal data-policy-part>
                  <RichText text={paragraph} highlightClassName="highlight-dark" />
                </p>
              ))}
            </div>
          </div>
        </PageGrid>
      </Container>

      {/* Full-bleed panoramic park background + right cutout portrait slot */}
      <div data-policy-media className="relative mt-8 lg:mt-12">
        <div data-reveal data-policy-part className="relative">
          <ImageSlot
            ariaLabel={policyIntro.panorama.ariaLabel}
            label={policyIntro.panorama.label}
            meta={policyIntro.panorama.meta}
            aspect="panoramic"
          />

          <div className="absolute bottom-0 right-4 z-20 w-[140px] sm:w-[176px] md:right-12 md:w-[220px] lg:right-24 lg:w-64">
            <ImageSlot
              ariaLabel={policyIntro.cutout.ariaLabel}
              label={policyIntro.cutout.label}
              meta={policyIntro.cutout.meta}
              aspect="3/4"
              variant="cutout"
              icon={User}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
