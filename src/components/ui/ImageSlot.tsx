import { Image as ImageIcon, type LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

export type ImageSlotAspect = '4/3' | '3/4' | 'panoramic' | '16/10' | 'viz'
export type ImageSlotVariant = 'default' | 'grayscale' | 'onGreen' | 'cutout'

export interface ImageSlotProps {
  label: string
  meta?: string
  ariaLabel: string
  aspect?: ImageSlotAspect
  variant?: ImageSlotVariant
  icon?: LucideIcon
  className?: string
}

const aspectClasses: Record<ImageSlotAspect, string> = {
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  panoramic: 'aspect-[16/7] md:aspect-[21/6]',
  '16/10': 'aspect-[16/10]',
  viz: 'aspect-[16/8] md:aspect-[16/7]',
}

const variantClasses: Record<
  ImageSlotVariant,
  { root: string; icon: string; label: string; meta: string }
> = {
  default: {
    root: 'border-brand-dark/25 bg-[linear-gradient(145deg,rgba(13,44,17,0.05)_0%,rgba(44,146,106,0.09)_100%)]',
    icon: 'text-brand-dark/35',
    label: 'text-brand-dark/[0.72]',
    meta: 'text-brand-dark/[0.48]',
  },
  grayscale: {
    root: 'border-brand-dark/25 bg-[linear-gradient(155deg,rgba(13,44,17,0.08)_0%,rgba(13,44,17,0.16)_100%)] grayscale',
    icon: 'text-brand-dark/35',
    label: 'text-brand-dark/[0.72]',
    meta: 'text-brand-dark/[0.48]',
  },
  cutout: {
    root: 'border-brand-green/45 bg-brand-white/[0.78] shadow-[0_8px_24px_rgba(13,44,17,0.08)] backdrop-blur-[4px]',
    icon: 'text-brand-dark/35',
    label: 'text-brand-dark/[0.72]',
    meta: 'text-brand-dark/[0.48]',
  },
  onGreen: {
    root: 'border-brand-light/45 bg-brand-dark/20',
    icon: 'text-brand-light/[0.72]',
    label: 'text-brand-white',
    meta: 'text-brand-white/[0.68]',
  },
}

/**
 * Locked-aspect image placeholder. Swap the inner markup for a real <img>
 * later without touching the surrounding layout.
 */
export function ImageSlot({
  label,
  meta,
  ariaLabel,
  aspect = '4/3',
  variant = 'default',
  icon: Icon = ImageIcon,
  className,
}: ImageSlotProps) {
  const styles = variantClasses[variant]

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn(
        'relative flex w-full flex-col items-center justify-center overflow-hidden border border-dashed p-4 text-center',
        aspectClasses[aspect],
        styles.root,
        className,
      )}
    >
      <Icon className={cn('mb-2 h-6 w-6 shrink-0', styles.icon)} strokeWidth={1.5} aria-hidden="true" />
      <span className={cn('font-sans text-[13px] font-medium leading-[1.4]', styles.label)}>
        {label}
      </span>
      {meta ? (
        <span
          className={cn(
            'mt-1 font-sans text-[11px] font-normal tracking-[0.02em]',
            styles.meta,
          )}
        >
          {meta}
        </span>
      ) : null}
    </div>
  )
}
