import { Container, PageGrid } from '../layout/PageGrid'
import { ImageSlot } from '../ui/ImageSlot'
import { references } from '../../data/references'
import { sectionIds } from '../../data/site'

export function ReferencesSection() {
  return (
    <section
      id={sectionIds.references}
      data-section
      className="bg-brand-white pb-16 pt-8 lg:pb-16 lg:pt-12"
    >
      <Container>
        <PageGrid className="items-end">
          {/* Left column (4 cols): reference list */}
          <div
            data-reveal
            className="flex flex-col gap-4 md:col-span-4 lg:pb-4 lg:pr-8"
          >
            <div className="flex items-baseline gap-3">
              <h2 className="font-display text-[18px] font-bold leading-[1.65] text-brand-dark">
                {references.heading}
              </h2>
              <span className="border border-dashed border-brand-dark/25 px-2 py-[1px] font-sans text-[11px] font-medium text-brand-dark/[0.52]">
                {references.mockupNote}
              </span>
            </div>

            <ul className="flex list-none flex-col gap-3 p-0">
              {references.items.map((item, index) => (
                <li
                  key={`${item.title}-${index}`}
                  className="group font-sans text-[13px] leading-[1.6] text-brand-dark/[0.78]"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-medium text-brand-dark underline decoration-brand-dark/45 underline-offset-[3px] transition-colors duration-200 group-hover:text-brand-green group-hover:decoration-brand-green"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <span className="font-medium text-brand-dark underline decoration-brand-dark/45 underline-offset-[3px] transition-colors duration-200 group-hover:text-brand-green group-hover:decoration-brand-green">
                      {item.title}
                    </span>
                  )}
                  {' — '}
                  {item.description}
                </li>
              ))}
            </ul>
          </div>

          {/* Right column (4 cols): 3 vertically stacked park photos */}
          <div data-reveal className="flex flex-col gap-1 md:col-span-4">
            {references.images.map((image) => (
              <ImageSlot
                key={image.label}
                ariaLabel={image.ariaLabel}
                label={image.label}
                meta={image.meta}
                aspect="16/10"
              />
            ))}
          </div>
        </PageGrid>
      </Container>
    </section>
  )
}
