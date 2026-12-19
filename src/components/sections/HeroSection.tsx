import { ArrowDown } from 'lucide-react'
import { LinkButton } from '../ui/LinkButton'
import { ParkCarousel } from '../ui/ParkCarousel'
import { hero } from '../../data/hero'
import { sectionIds } from '../../data/site'

function renderTitleLine(text: string) {
  return Array.from(
    new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(text),
    ({ segment }, index) => (
      <span key={index} data-hero-title-char className="inline-block">
        {segment}
      </span>
    ),
  )
}

export function HeroSection() {
  const [mainSlot, leftSlot, rightSlot] = hero.imageSlots

  return (
    <section
      id={sectionIds.hero}
      data-section
      className="relative h-auto overflow-hidden bg-brand-white pb-6 pt-3 md:pt-12 lg:h-svh lg:py-0"
    >
      {/*
        Below lg: single column, page margins (16/32px).
        From lg: two equal columns with the page gutter. The left column keeps
        a fixed 64px page margin while the photo column runs flush to the right
        viewport edge.
      */}
      <div className="grid grid-cols-1 gap-6 md:gap-8 lg:h-full lg:grid-cols-2 lg:grid-rows-1 lg:gap-8">
        {/* Left column: display headline & scroll CTA */}
        <div className="flex min-w-0 flex-col px-4 md:px-8 lg:min-h-0 lg:pl-16 lg:pr-0">
          <div
            className="flex min-h-0 flex-1 flex-col justify-center gap-1 py-2 md:gap-5 md:py-6 lg:gap-[clamp(1rem,3svh,1.75rem)] lg:py-[clamp(1rem,4svh,3rem)]"
          >
            <h1
              aria-label={`${hero.title.line1} ${hero.title.line2}`}
              className="font-display text-[clamp(48px,calc(30vw_-_38px),70px)] font-bold leading-[1.04] tracking-[-0.03em] text-brand-dark md:text-[clamp(56px,8vw,84px)] lg:text-[clamp(56px,min(8.9vw,13svh),128px)]"
            >
              <span aria-hidden="true" className="block">
                {renderTitleLine(hero.title.line1)}
              </span>
              <span className="inline-flex items-center gap-[clamp(0.75rem,9vw,1.75rem)] lg:flex lg:w-full lg:gap-[0.5em]">
                <span aria-hidden="true">
                  {renderTitleLine(hero.title.line2)}
                </span>
                {/* The tight viewBox keeps the tree close beside the headline. */}
                <svg
                  viewBox="6 6 52 52"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  data-hero-title-icon
                  className="inline-block h-[0.8em] w-[0.8em] shrink-0 text-brand-green lg:h-[0.68em] lg:w-[0.68em]"
                >
                  <path d="M32 6C23.5 6 16.8 11.6 15.6 19.2C10.1 20.6 6 25.6 6 31.6C6 38.7 11.7 44.4 18.8 44.4H28V56C28 57.1 28.9 58 30 58H34C35.1 58 36 57.1 36 56V44.4H45.2C52.3 44.4 58 38.7 58 31.6C58 25.6 53.9 20.6 48.4 19.2C47.2 11.6 40.5 6 32 6Z" />
                </svg>
              </span>
            </h1>

            <p
              data-hero-subtitle
              className="w-full text-[16px] leading-[1.7] text-brand-dark/[0.82] lg:text-[clamp(14px,4.4svh,32px)]"
            >
              {hero.subtitle}
            </p>
          </div>

          <div data-hero-cta className="mt-4 pb-2 md:mt-0 lg:pb-6">
            <LinkButton
              href={hero.cta.href}
              icon={ArrowDown}
              variant="solid"
              className="lg:py-6"
            >
              {hero.cta.label}
            </LinkButton>
          </div>
        </div>

        {/* Right column: full-bleed garden photo carousel framed in dark green */}
        <div data-reveal className="min-w-0 px-4 md:px-8 lg:h-full lg:min-h-0 lg:pl-0 lg:pr-0">
          <div className="border border-brand-dark bg-brand-dark lg:h-full lg:min-h-0">
            <div className="flex flex-col gap-px lg:h-full lg:min-h-0">
              <ParkCarousel
                photos={mainSlot.photos}
                priority
                showIndicator
                interval={5200}
                startDelay={800}
                position="50% 58%"
                className="aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-[1.55]"
              />

              <div className="grid grid-cols-2 gap-px lg:min-h-0 lg:flex-1 lg:grid-rows-1">
                <ParkCarousel
                  photos={leftSlot.photos}
                  showIndicator
                  interval={5900}
                  startDelay={2300}
                  position="50% 55%"
                  className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-0"
                />
                <ParkCarousel
                  photos={rightSlot.photos}
                  showIndicator
                  interval={6600}
                  startDelay={3900}
                  position="50% 55%"
                  className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
