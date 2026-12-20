import { useEffect, useRef } from 'react'
import {
  pixelMapBlue,
  pixelMapBright,
  pixelMapDark,
  type PixelCell,
} from '../../data/concretePixelMap'

const HOVER_SCALE = 1.35
const HOVER_RADIUS = 72
const HOVER_EASE = 0.22

// Ripples emitted while the pointer travels: each one expands outward from the
// point it was spawned, so dragging the cursor sends rings sideways across the
// map like a water wake.
const RIPPLE_SPEED = 230 // SVG units per second
const RIPPLE_LIFETIME = 1 // seconds
const RIPPLE_SIGMA = 18 // ring thickness in SVG units
const RIPPLE_SPAWN_DISTANCE = 9 // SVG units between spawned ripples
const RIPPLE_MAX = 48

// bright accent green used by the map's highlight cells (`#13F832`)
const HOVER_RGB = [19, 248, 50] as const

type Rgb = readonly [number, number, number]

function renderCells(
  map: readonly PixelCell[],
  options: {
    className?: string
    delay?: (index: number) => string
    rgb: Rgb
  },
) {
  return map.map(([x, y, width, height], index) => {
    const cx = x + width / 2
    const cy = y + height / 2
    return (
      <g key={index} data-cell data-cx={cx} data-cy={cy}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          data-rgb={options.rgb.join(',')}
          className={options.className}
          style={options.delay ? { animationDelay: options.delay(index) } : undefined}
        />
      </g>
    )
  })
}

/**
 * Pixel-art Bangkok map (from `public/images/concrete/frame.svg`, converted to
 * individual cells so each one can be animated by GSAP in `useGsapReveal`).
 *
 * Ambient glow/river shimmer is done with CSS keyframes on `fill-opacity`, so
 * it never fights the GSAP `opacity` tween used for the assemble sequence.
 *
 * Pointer lens + water ripples: on fine pointers each cell near the cursor
 * swells around its own centre toward `HOVER_SCALE` and blends its fill toward
 * the base green. Moving the cursor emits ripple sources that expand outward at
 * `RIPPLE_SPEED`, lifting and tinting cells as the ring passes. The SVG itself
 * never scales; the lens lives on the wrapper `<g>` transform attribute and
 * inline fill on `<rect>` so it composes with the CSS transform GSAP uses for
 * assembling. Skipped entirely for reduced motion.
 */
export function ConcretePixelMap({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const nodes = Array.from(svg.querySelectorAll<SVGGElement>('[data-cell]')).map(
      (el) => {
        const rect = el.querySelector('rect')!
        const base = rect.dataset.rgb!.split(',').map(Number)
        return {
          el,
          rect,
          base,
          cx: Number(el.dataset.cx),
          cy: Number(el.dataset.cy),
          scale: 1,
          mix: 0,
          appliedScale: 1,
          appliedMix: 0,
          front: false,
        }
      },
    )

    let pointer: { x: number; y: number } | null = null
    let lastSpawn: { x: number; y: number } | null = null
    let frame: number | null = null
    const ripples: { x: number; y: number; born: number }[] = []

    const apply = (node: (typeof nodes)[number]) => {
      if (Math.abs(node.scale - 1) < 0.0005) {
        if (node.el.hasAttribute('transform')) node.el.removeAttribute('transform')
      } else {
        // Lift strongly tinted cells to the top of their layer so the glowing
        // core of the lens paints over dimmer neighbours instead of the other
        // way round (SVG has no z-index).
        if (node.mix >= 0.3 && !node.front) {
          node.el.parentNode?.appendChild(node.el)
          node.front = true
        }
        node.el.setAttribute(
          'transform',
          `translate(${node.cx} ${node.cy}) scale(${node.scale}) translate(${-node.cx} ${-node.cy})`,
        )
      }
      node.appliedScale = node.scale

      if (node.mix < 0.002) {
        if (node.rect.style.fill) node.rect.style.fill = ''
      } else {
        const r = Math.round(node.base[0] + (HOVER_RGB[0] - node.base[0]) * node.mix)
        const g = Math.round(node.base[1] + (HOVER_RGB[1] - node.base[1]) * node.mix)
        const b = Math.round(node.base[2] + (HOVER_RGB[2] - node.base[2]) * node.mix)
        node.rect.style.fill = `rgb(${r}, ${g}, ${b})`
      }
      node.appliedMix = node.mix
      if (node.mix < 0.15) node.front = false
    }

    const tick = () => {
      const now = performance.now()
      let active = false

      // Drop ripples that have faded out; keep the loop alive while any remain.
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].born > RIPPLE_LIFETIME * 1000) ripples.splice(i, 1)
      }
      const waves = ripples.length
        ? ripples.map((ripple) => {
            const age = (now - ripple.born) / 1000
            const fade = 1 - age / RIPPLE_LIFETIME
            return {
              x: ripple.x,
              y: ripple.y,
              radius: age * RIPPLE_SPEED,
              amp: fade * Math.sqrt(fade),
            }
          })
        : null
      if (waves) active = true

      for (const node of nodes) {
        let target = 0

        // Steady lens under the cursor.
        if (pointer) {
          const distance = Math.hypot(node.cx - pointer.x, node.cy - pointer.y)
          if (distance < HOVER_RADIUS) {
            const t = 1 - distance / HOVER_RADIUS
            // smoothstep so the edge of the lens has no hard ring
            target = t * t * (3 - 2 * t)
          }
        }

        // Expanding rings from the drag path.
        if (waves) {
          for (const wave of waves) {
            const distance = Math.hypot(node.cx - wave.x, node.cy - wave.y)
            const spread = (distance - wave.radius) / RIPPLE_SIGMA
            const ring = Math.exp(-0.5 * spread * spread) * wave.amp
            if (ring > target) target = ring
          }
        }

        const targetScale = 1 + (HOVER_SCALE - 1) * target

        const scaleDiff = targetScale - node.scale
        if (Math.abs(scaleDiff) > 0.0005) {
          node.scale += scaleDiff * HOVER_EASE
          active = true
        } else {
          node.scale = targetScale
        }

        // Gamma-lift the tint so the mid ring reads clearly instead of fading
        // into the dark grid.
        const mixTarget = Math.pow(target, 0.72)
        const mixDiff = mixTarget - node.mix
        if (Math.abs(mixDiff) > 0.002) {
          node.mix += mixDiff * HOVER_EASE
          active = true
        } else {
          node.mix = mixTarget
        }

        if (node.scale !== node.appliedScale || node.mix !== node.appliedMix) {
          apply(node)
        }
      }

      frame = active ? requestAnimationFrame(tick) : null
    }

    const start = () => {
      if (frame === null) frame = requestAnimationFrame(tick)
    }

    const handleMove = (event: PointerEvent) => {
      const matrix = svg.getScreenCTM()
      if (!matrix) return
      const point = svg.createSVGPoint()
      point.x = event.clientX
      point.y = event.clientY
      const local = point.matrixTransform(matrix.inverse())
      pointer = { x: local.x, y: local.y }

      // Spawn a ripple only after the cursor has travelled far enough, so a
      // slow drag leaves a soft wake instead of stacking rings on one spot.
      if (
        !lastSpawn ||
        Math.hypot(local.x - lastSpawn.x, local.y - lastSpawn.y) >= RIPPLE_SPAWN_DISTANCE
      ) {
        ripples.push({ x: local.x, y: local.y, born: performance.now() })
        if (ripples.length > RIPPLE_MAX) ripples.shift()
        lastSpawn = { x: local.x, y: local.y }
      }
      start()
    }

    const handleLeave = () => {
      pointer = null
      lastSpawn = null
      start()
    }

    svg.addEventListener('pointermove', handleMove)
    svg.addEventListener('pointerleave', handleLeave)

    return () => {
      svg.removeEventListener('pointermove', handleMove)
      svg.removeEventListener('pointerleave', handleLeave)
      if (frame !== null) cancelAnimationFrame(frame)
      nodes.forEach((node) => {
        node.el.removeAttribute('transform')
        node.rect.style.fill = ''
      })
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
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Invisible hit area so the lens follows the cursor over the gaps too */}
      <rect width="747" height="552" fill="transparent" />
      <g data-map-layer="blue" fill="#1F5FD1">
        {renderCells(pixelMapBlue, {
          rgb: [31, 95, 209],
          className: 'pixel-map-river',
          delay: (index) => `${(index * 0.14).toFixed(2)}s`,
        })}
      </g>
      <g data-map-layer="dark" fill="#0D2C11">
        {renderCells(pixelMapDark, { rgb: [13, 44, 17] })}
      </g>
      <g data-map-layer="bright" fill="#13F832">
        {renderCells(pixelMapBright, {
          rgb: [19, 248, 50],
          className: 'pixel-map-bright',
          delay: (index) => `${(index * 0.38).toFixed(2)}s`,
        })}
      </g>
    </svg>
  )
}
