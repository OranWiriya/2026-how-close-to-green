import { ArrowDown } from 'lucide-react'
import { LineBreakText } from '../ui/LineBreakText'
import { LinkButton } from '../ui/LinkButton'
import { ParkCarousel } from '../ui/ParkCarousel'
import { hero } from '../../data/hero'
import { sectionIds } from '../../data/site'

export function HeroSection() {
  const [mainSlot, leftSlot, rightSlot] = hero.imageSlots

  return (
    <section
      id={sectionIds.hero}
      data-section
      className="relative overflow-hidden bg-brand-white pb-6 pt-8 md:pt-12 lg:pb-8 lg:pt-16"
    >
      {/*
        Below lg: single column, page margins (16/32px).
        From lg: two equal columns with the page gutter. The left column keeps
        the 64px page margin (or the centered 1440px container margin on wider
        screens) while the photo column runs flush to the right viewport edge.
      */}
      <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2 lg:gap-6">
        {/* Left column: display headline & scroll CTA */}
        <div className="flex min-w-0 flex-col px-4 md:px-8 lg:pl-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:pr-0">
          <div
            data-reveal
            className="flex flex-1 flex-col justify-center gap-5 py-6 lg:gap-7 lg:py-12"
          >
            <h1 className="font-display text-[clamp(48px,12.5vw,72px)] font-bold leading-[1.04] tracking-[-0.03em] text-brand-dark md:text-[clamp(56px,8vw,84px)] lg:text-[clamp(88px,8.9vw,128px)]">
              <span className="block">{hero.title.line1}</span>
              <span className="inline-flex items-baseline gap-2.5">
                <span>{hero.title.line2}</span>
                {/* Tree path keeps a 52×52 viewBox with no trailing padding, and
                    sits on the text baseline so its bottom matches the glyph ink
                    instead of the line box. */}
                <svg
                  viewBox="6 6 52 52"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="inline-block h-[0.68em] w-[0.68em] shrink-0 translate-y-[0.008em] self-baseline text-brand-green"
                >
                  <path d="M32 6C23.5 6 16.8 11.6 15.6 19.2C10.1 20.6 6 25.6 6 31.6C6 38.7 11.7 44.4 18.8 44.4H28V56C28 57.1 28.9 58 30 58H34C35.1 58 36 57.1 36 56V44.4H45.2C52.3 44.4 58 38.7 58 31.6C58 25.6 53.9 20.6 48.4 19.2C47.2 11.6 40.5 6 32 6Z" />
                </svg>
              </span>
            </h1>

            <p className="max-w-[340px] text-[16px] leading-[1.7] text-brand-dark/[0.82] lg:text-[19px]">
              <LineBreakText lines={hero.subtitle} />
            </p>
          </div>

          <div data-reveal className="pb-2 lg:pb-1">
            <LinkButton href={hero.cta.href} icon={ArrowDown} variant="solid">
              {hero.cta.label}
            </LinkButton>
          </div>
        </div>

        {/* Right column: full-bleed garden photo carousel framed in dark green */}
        <div data-reveal className="min-w-0 px-4 md:px-8 lg:pl-0 lg:pr-0">
          <div className="border border-brand-dark bg-brand-dark lg:h-[min(74svh,760px)]">
            <div className="flex flex-col gap-px lg:h-full">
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
