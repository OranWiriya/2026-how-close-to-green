import { Container } from '../layout/PageGrid'
import { ImageSlot } from '../ui/ImageSlot'
import { response } from '../../data/response'
import { sectionIds } from '../../data/site'

export function ResponseSection() {
  return (
    <section
      id={sectionIds.response}
      data-section
      className="bg-brand-white pb-16 pt-12 lg:pb-32 lg:pt-16"
    >
      <Container>
        <div data-reveal className="mb-8 flex max-w-[920px] flex-col gap-4">
          <h2 className="font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.18] text-brand-green">
            {response.heading}
          </h2>
          <p className="text-[15px] leading-[1.78] text-brand-dark/[0.88] md:text-[16px]">
            {response.copy}
          </p>
        </div>

        {/* 3-column grayscale photo strip */}
        <div data-reveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {response.images.map((image) => (
            <ImageSlot
              key={image.label}
              ariaLabel={image.ariaLabel}
              label={image.label}
              meta={image.meta}
              aspect="3/4"
              variant="grayscale"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
