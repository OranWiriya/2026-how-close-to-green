import { MapPin } from 'lucide-react'
import { Container, PageGrid } from '../layout/PageGrid'
import { challenge } from '../../data/challenge'
import { sectionIds } from '../../data/site'

const mapGridStyle = {
  backgroundImage:
    'linear-gradient(to right, rgba(13, 44, 17, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 44, 17, 0.1) 1px, transparent 1px)',
  backgroundSize: '28px 28px',
}

export function ChallengeSection() {
  return (
    <section id={sectionIds.challenge} data-section className="bg-brand-white pb-16 pt-4">
      <Container>
        <div className="bg-brand-purple px-6 py-12 text-brand-white md:px-12 md:py-16 lg:px-16 lg:py-20">
          <PageGrid className="items-center">
            {/* Left column (4 cols): heading + walkability critique */}
            <div data-reveal className="flex flex-col gap-4 md:col-span-4 lg:pr-6">
              <h2 className="font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.18] text-brand-white">
                {challenge.heading}
              </h2>
              <p className="text-[15px] leading-[1.78] text-brand-white/[0.94] md:text-[16px]">
                {challenge.copy}
              </p>
            </div>

            {/* Right column (4 cols): grayscale map with 800m radius mockup */}
            <div data-reveal className="w-full md:col-span-4">
              <div
                role="img"
                aria-label={challenge.mapAriaLabel}
                className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border border-dashed border-brand-white/60 bg-[#d9dcd9] p-4 text-center"
                style={mapGridStyle}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute flex aspect-square w-[66%] items-center justify-center rounded-full border-2 border-brand-green bg-brand-green/[0.28]"
                >
                  <MapPin
                    className="h-[34px] w-[34px] text-brand-green drop-shadow-[0_2px_4px_rgba(13,44,17,0.25)]"
                    fill="currentColor"
                    stroke="#FAFAFA"
                    strokeWidth={1.5}
                  />
                </div>

                <span className="relative z-[2] mt-auto bg-brand-dark/[0.78] px-3 py-1 font-sans text-[12px] font-medium leading-[1.65] text-brand-white">
                  {challenge.mapCaption}
                </span>
              </div>
            </div>
          </PageGrid>
        </div>
      </Container>
    </section>
  )
}
