import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

/**
 * Page container: max 1440px, with the responsive page margins from the
 * design system — 16px mobile, 32px tablet, 64px desktop.
 */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-container px-4 md:px-8 lg:px-16', className)}
      {...props}
    />
  )
}

/**
 * 8-column editorial grid on desktop, 4 columns on tablet and a single
 * column on mobile, with a constant 24px gutter.
 */
export function PageGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8', className)}
      {...props}
    />
  )
}
