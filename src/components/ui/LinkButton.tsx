import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

export type LinkButtonVariant = 'solid' | 'inline' | 'scrollTop'

export interface LinkButtonProps {
  children: ReactNode
  href?: string
  variant?: LinkButtonVariant
  icon?: LucideIcon
  iconPosition?: 'start' | 'end'
  className?: string
  title?: string
  ariaLabel?: string
}

const variantClasses: Record<LinkButtonVariant, string> = {
  solid:
    'group flex w-full items-center justify-between gap-4 bg-brand-green px-6 py-5 font-display text-[22px] font-normal leading-[1.5] text-brand-white transition-colors duration-200 hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-green lg:px-8 lg:py-6 lg:text-[28px]',
  inline:
    'group inline-flex items-center gap-1.5 font-display text-[13px] text-brand-white/[0.88] no-underline transition-colors duration-200 hover:text-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-light',
  scrollTop:
    'group inline-flex items-center gap-1.5 font-display text-[13px] text-brand-white no-underline transition-colors duration-200 hover:text-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-light',
}

const iconClasses: Record<LinkButtonVariant, string> = {
  solid:
    'cta-arrow h-6 w-6 shrink-0 lg:h-7 lg:w-7',
  inline:
    'h-[13px] w-[13px] shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]',
  scrollTop:
    'h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5',
}

/**
 * Anchor styled for the design system. Renders a <span> when no href is
 * supplied so placeholder social links stay non-interactive.
 */
export function LinkButton({
  children,
  href,
  variant = 'solid',
  icon: Icon,
  iconPosition = 'end',
  className,
  title,
  ariaLabel,
}: LinkButtonProps) {
  const classes = cn(variantClasses[variant], className)
  const icon = Icon ? <Icon className={iconClasses[variant]} aria-hidden="true" /> : null
  // Ekkamai Vibe has only static 400 / 700 / 900 faces, so font-weight cannot
  // interpolate. The Regular layer morphs toward Heavy (outline stroke +
  // horizontal widen, see tokens.css) and then settles onto the real Heavy
  // face, so the weight rises continuously instead of cross-fading abruptly.
  const label =
    variant === 'solid' ? (
      <span className="cta-label relative inline-grid">
        <span className="cta-label-regular col-start-1 row-start-1 justify-self-start whitespace-nowrap font-normal">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="cta-label-heavy pointer-events-none col-start-1 row-start-1 select-none whitespace-nowrap font-black"
        >
          {children}
        </span>
      </span>
    ) : (
      <span>{children}</span>
    )
  const content = (
    <>
      {icon && iconPosition === 'start' ? (
        <span className="inline-flex shrink-0 overflow-hidden">{icon}</span>
      ) : null}
      {label}
      {icon && iconPosition === 'end' ? (
        <span className="inline-flex shrink-0 overflow-hidden">{icon}</span>
      ) : null}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} title={title} aria-label={ariaLabel}>
        {content}
      </a>
    )
  }

  return (
    <span className={classes} title={title} aria-label={ariaLabel}>
      {content}
    </span>
  )
}
