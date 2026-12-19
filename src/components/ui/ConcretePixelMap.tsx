import { useEffect, useRef } from 'react'
import {
  pixelMapBlue,
  pixelMapBright,
  pixelMapDark,
  type PixelCell,
} from '../../data/concretePixelMap'

function cells(map: readonly PixelCell[]) {
  return map.map(([x, y, width, height], index) => (
    <rect key={index} x={x} y={y} width={width} height={height} />
  ))
}

/**
 * Pixel-art Bangkok map (from `public/images/concrete/frame.svg`, converted to
 * individual cells so each one can be animated by GSAP in `useGsapReveal`).
 *
 * Ambient glow/river shimmer is done with CSS keyframes on `fill-opacity`, so
 * it never fights the GSAP `opacity` tween used for the assemble sequence.
 * On hover (fine pointer) the whole map scales up to 1.1; skipped for reduced
 * motion.
 */
export function ConcretePixelMap({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const handleEnter = () => svg.classList.add('is-hovered')
    const handleLeave = () => svg.classList.remove('is-hovered')

    svg.addEventListener('pointerenter', handleEnter)
    svg.addEventListener('pointerleave', handleLeave)

    return () => {
      svg.removeEventListener('pointerenter', handleEnter)
      svg.removeEventListener('pointerleave', handleLeave)
      svg.classList.remove('is-hovered')
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      data-concrete-map
      aria-hidden="true"
      viewBox="0 0 747 552"
      width={747}
      height={552}
      className={['concrete-pixel-map', className].filter(Boolean).join(' ')}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Invisible hit area so parallax works over the gaps too */}
      <rect width="747" height="552" fill="transparent" />
      <g data-map-layer="blue" fill="#1F5FD1">
        {pixelMapBlue.map(([x, y, width, height], index) => (
          <rect
            key={index}
            x={x}
            y={y}
            width={width}
            height={height}
            className="pixel-map-river"
            style={{ animationDelay: `${(index * 0.14).toFixed(2)}s` }}
          />
        ))}
      </g>
      <g data-map-layer="dark" fill="#0D2C11">
        {cells(pixelMapDark)}
      </g>
      <g data-map-layer="bright" fill="#13F832">
        {pixelMapBright.map(([x, y, width, height], index) => (
          <rect
            key={index}
            x={x}
            y={y}
            width={width}
            height={height}
            className="pixel-map-bright"
            style={{ animationDelay: `${(index * 0.38).toFixed(2)}s` }}
          />
        ))}
      </g>
    </svg>
  )
}
