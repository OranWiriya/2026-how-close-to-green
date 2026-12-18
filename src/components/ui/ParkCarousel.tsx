import { useEffect, useState } from 'react'
import { cn } from '../../lib/cn'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export interface ParkPhoto {
  src: string
  alt: string
  park: string
}

export interface ParkCarouselProps {
  photos: ParkPhoto[]
  /** Milliseconds between slides. */
  interval?: number
  /** Stagger before the first automatic slide, so the three slots don't move together. */
  startDelay?: number
  /** Load the first photo eagerly (used for the large slot above the fold). */
  priority?: boolean
  /** Show the slide indicator at the bottom-right of the slot. */
  showIndicator?: boolean
  /** Object-position for the photography crop. */
  position?: string
  className?: string
}

/**
 * Full-bleed photo slot that cycles through garden photos right-to-left.
 *
 * - Slides sit in a horizontal track; `translateX(-index * 100%)` pushes the
 *   current photo out to the left while the next one enters from the right.
 * - Pauses on hover / keyboard focus and while the tab is hidden.
 * - Does not auto-advance when `prefers-reduced-motion: reduce` is set.
 */
export function ParkCarousel({
  photos,
  interval = 5000,
  startDelay = 0,
  priority = false,
  showIndicator = false,
  position = '50% 50%',
  className,
}: ParkCarouselProps) {
  const [index, setIndex] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const count = photos.length

  const selectSlide = (nextIndex: number) => {
    setIndex(nextIndex)
    setCycle((current) => current + 1)
  }

  useEffect(() => {
    if (reducedMotion || paused || count < 2) return

    let intervalId: number | undefined
    const startId = window.setTimeout(() => {
      setIndex((current) => (current + 1) % count)
      intervalId = window.setInterval(() => {
        if (!document.hidden) {
          setIndex((current) => (current + 1) % count)
        }
      }, interval)
    }, startDelay)

    return () => {
      window.clearTimeout(startId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [count, cycle, interval, paused, reducedMotion, startDelay])

  if (count === 0) return null

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`ภาพสวนในกรุงเทพมหานคร จำนวน ${count} ภาพ`}
      className={cn(
        'group/carousel relative isolate h-full w-full overflow-hidden bg-brand-dark/90',
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="flex h-full w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {photos.map((photo, photoIndex) => {
          const active = photoIndex === index
          return (
            <div
              key={photo.src}
              aria-hidden={!active}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                loading={photoIndex === 0 && priority ? 'eager' : 'lazy'}
                decoding="async"
                className="block h-full w-full select-none object-cover"
                style={{ objectPosition: position }}
              />
            </div>
          )
        })}
      </div>

      {showIndicator ? (
        <div className="absolute bottom-0.5 right-1 z-10 flex items-center">
          {photos.map((photo, photoIndex) => {
            const active = photoIndex === index
            return (
              <button
                key={photo.src}
                type="button"
                aria-label={`แสดงภาพที่ ${photoIndex + 1}: ${photo.park}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => selectSlide(photoIndex)}
                className="group/dot flex h-6 w-7 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
              >
                <span
                  className={cn(
                    'block h-px w-5 transition-colors duration-300',
                    active
                      ? 'bg-brand-green'
                      : 'bg-brand-white/55 group-hover/dot:bg-brand-white/90',
                  )}
                />
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
