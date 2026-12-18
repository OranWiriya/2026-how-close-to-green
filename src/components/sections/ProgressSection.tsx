import { ChartLine, LayoutGrid, MapPin, type LucideIcon } from 'lucide-react'
import { Container } from '../layout/PageGrid'
import { ImageSlot } from '../ui/ImageSlot'
import { LineBreakText } from '../ui/LineBreakText'
import { useTabs } from '../../hooks/useTabs'
import { progress, type ProgressVizIcon } from '../../data/progress'
import { sectionIds } from '../../data/site'

const vizIcons: Record<ProgressVizIcon, LucideIcon> = {
  chart: ChartLine,
  map: MapPin,
  grid: LayoutGrid,
}

export function ProgressSection() {
  const { activeIndex, getTabProps } = useTabs(progress.tabs.length, 'horizontal')

  return (
    <section
      id={sectionIds.progress}
      data-section
      className="bg-brand-white pb-16 pt-12 lg:pb-16 lg:pt-16"
    >
      <Container>
        <h2
          data-reveal
          className="mb-6 font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.18] text-brand-green"
        >
          <LineBreakText lines={progress.heading} />
        </h2>

        <div data-reveal>
          {/* Tab list */}
          <div
            role="tablist"
            aria-label={progress.tablistLabel}
            className="grid grid-cols-1 sm:grid-cols-3"
          >
            {progress.tabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                id={`progress-tab-${tab.id}`}
                aria-controls={`progress-panel-${tab.id}`}
                {...getTabProps(index)}
                className="relative appearance-none border-b border-r border-b-brand-white/[0.16] border-r-brand-white/[0.22] bg-brand-mint px-6 py-4 text-center font-display text-[16px] font-semibold leading-[normal] text-brand-white/90 transition-colors duration-200 last:border-r-0 hover:bg-brand-mint-dark hover:text-brand-white focus-visible:z-[2] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-[3px] focus-visible:outline-brand-light aria-selected:bg-brand-green aria-selected:text-brand-white sm:border-b-0 sm:text-[18px] lg:px-8 lg:text-[20px]"
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          <div className="bg-brand-green px-6 py-8 text-brand-white md:p-12 lg:px-16 lg:pb-16 lg:pt-12">
            {progress.tabs.map((tab, index) => {
              const VizIcon = vizIcons[tab.viz.icon]

              return (
                <div
                  key={tab.id}
                  id={`progress-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`progress-tab-${tab.id}`}
                  className={index === activeIndex ? 'block' : 'hidden'}
                >
                  {tab.mockupTag ? (
                    <span className="mb-3 inline-block border border-brand-light/55 px-[10px] py-[2px] font-sans text-[12px] font-medium leading-[1.65] tracking-[0.02em] text-brand-light">
                      {tab.mockupTag}
                    </span>
                  ) : null}

                  <p className="max-w-[920px] text-[15px] leading-[1.8] text-brand-white/95 md:text-[16px]">
                    {tab.copy}
                    {tab.highlight ? (
                      <>
                        {' '}
                        <strong className="ml-1 inline-block font-display text-[1.35em] font-bold text-brand-light underline decoration-brand-light decoration-2 underline-offset-[5px]">
                          {tab.highlight}
                        </strong>
                      </>
                    ) : null}
                  </p>

                  <ImageSlot
                    ariaLabel={tab.viz.ariaLabel}
                    label={tab.viz.label}
                    meta={tab.viz.meta}
                    aspect="viz"
                    variant="onGreen"
                    icon={VizIcon}
                    className="mt-8 p-6"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
