import { cn } from '../../lib/cn'
import { Container, PageGrid } from '../layout/PageGrid'
import { useTabs } from '../../hooks/useTabs'
import {
  synthesis,
  synthesisPixelPattern,
  type SynthesisCardTone,
} from '../../data/synthesis'
import { sectionIds } from '../../data/site'

const pixelToneClasses = [
  'bg-transparent',
  'bg-brand-dark/[0.06]',
  'bg-brand-green/[0.14]',
] as const

const cardToneClasses: Record<SynthesisCardTone, string> = {
  green: 'bg-brand-green',
  dark: 'bg-brand-dark',
  purple: 'bg-brand-purple',
}

export function SynthesisSection() {
  const { activeIndex, getTabProps } = useTabs(synthesis.tabs.length, 'vertical')

  return (
    <section
      id={sectionIds.synthesis}
      data-section
      className="bg-brand-white pb-16 pt-8 lg:pb-32 lg:pt-12"
    >
      <Container>
        <PageGrid className="items-start">
          {/* Left column (4 cols): heading + vertical interactive menu */}
          <div data-reveal className="relative flex flex-col gap-6 md:col-span-4 lg:pt-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-4 z-[1] hidden grid-cols-[repeat(6,20px)] gap-1 opacity-45 lg:grid"
            >
              {synthesisPixelPattern.map((shade, index) => (
                <div
                  key={index}
                  className={cn('h-5 w-5', pixelToneClasses[shade])}
                />
              ))}
            </div>

            <h2 className="relative z-[2] font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.2] text-brand-green">
              {synthesis.heading}
            </h2>

            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label={synthesis.tablistLabel}
              className="relative z-[2] flex flex-col items-start gap-3"
            >
              {synthesis.tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  type="button"
                  id={`synth-tab-${tab.id}`}
                  aria-controls={`synth-panel-${tab.id}`}
                  {...getTabProps(index)}
                  className="relative appearance-none bg-transparent px-0 py-1 text-left font-sans text-[16px] font-normal leading-[normal] text-brand-dark/50 transition-colors duration-200 hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green aria-selected:font-bold aria-selected:text-brand-dark lg:text-[18px]"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right column (4 cols): 3 stacked color cards per menu item */}
          <div data-reveal className="flex flex-col md:col-span-4">
            {synthesis.tabs.map((tab, index) => (
              <div
                key={tab.id}
                id={`synth-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`synth-tab-${tab.id}`}
                className={index === activeIndex ? 'flex flex-col gap-4' : 'hidden'}
              >
                {tab.cards.map((card) => (
                  <article
                    key={card.title}
                    className={cn(
                      'flex flex-col gap-2 px-8 py-6 text-brand-white',
                      cardToneClasses[card.tone],
                    )}
                  >
                    {card.badge ? (
                      <span className="mb-1 self-start border border-brand-light/50 px-2 py-[2px] font-sans text-[11px] font-medium text-brand-light">
                        {card.badge}
                      </span>
                    ) : null}
                    <h3 className="font-display text-[18px] font-bold leading-[1.35] text-brand-white lg:text-[20px]">
                      {card.title}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.7] text-brand-white/[0.92] lg:text-[15px]">
                      {card.body}
                    </p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </PageGrid>
      </Container>
    </section>
  )
}
