import { useLayoutEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/cn";

export type LinkButtonVariant = "solid" | "inline" | "scrollTop";

interface WaveLetter {
  element: HTMLSpanElement;
  current: number;
  target: number;
  offset: number;
}

const MAX_STROKE = 0.07;
const WAVE_RADIUS = 25;
const WAVE_EASE = 0.14;

const ThaiSegmenter = (
  Intl as typeof Intl & {
    Segmenter: new (
      locales: string,
      options: { granularity: "grapheme" },
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  }
).Segmenter;

export interface LinkButtonProps {
  children: ReactNode;
  href?: string;
  variant?: LinkButtonVariant;
  icon?: LucideIcon;
  iconPosition?: "start" | "end";
  className?: string;
  title?: string;
  ariaLabel?: string;
}

const variantClasses: Record<LinkButtonVariant, string> = {
  solid:
    "group flex w-full items-center justify-between gap-4 bg-brand-green px-6 py-5 font-display text-[22px] font-normal leading-[1.5] text-brand-white transition-colors duration-200 hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-green lg:px-8 lg:py-6 lg:text-[28px]",
  inline:
    "group inline-flex items-center gap-1.5 font-display text-[13px] text-brand-white/[0.88] no-underline transition-colors duration-200 hover:text-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-light",
  scrollTop:
    "group inline-flex items-center gap-1.5 font-display text-[13px] text-brand-white no-underline transition-colors duration-200 hover:text-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-light",
};

const iconClasses: Record<LinkButtonVariant, string> = {
  solid: "cta-arrow h-6 w-6 shrink-0 lg:h-7 lg:w-7",
  inline:
    "h-[13px] w-[13px] shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]",
  scrollTop:
    "h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5",
};

/**
 * Anchor styled for the design system. Renders a <span> when no href is
 * supplied so placeholder social links stay non-interactive.
 */
export function LinkButton({
  children,
  href,
  variant = "solid",
  icon: Icon,
  iconPosition = "end",
  className,
  title,
  ariaLabel,
}: LinkButtonProps) {
  const classes = cn(variantClasses[variant], className);
  const icon = Icon ? (
    <Icon className={iconClasses[variant]} aria-hidden="true" />
  ) : null;
  const waveText =
    typeof children === "string" || typeof children === "number"
      ? String(children)
      : null;
  const waveEnabled = variant === "solid" && waveText !== null;
  const labelRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<WaveLetter[]>([]);
  const startAnimationRef = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    if (!waveEnabled || !labelRef.current) return;

    const elements = Array.from(
      labelRef.current.querySelectorAll<HTMLSpanElement>("[data-wave-letter]"),
    );
    const letters = elements.map((element) => ({
      element,
      current: 0,
      target: 0,
      offset: 0,
    }));
    lettersRef.current = letters;

    let frame: number | null = null;
    let disposed = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const box = labelRef.current;
      if (!box) return;
      const boxLeft = box.getBoundingClientRect().left;
      letters.forEach((letter) => {
        const bounds = letter.element.getBoundingClientRect();
        letter.offset = bounds.left - boxLeft + bounds.width / 2;
      });
    };

    const tick = () => {
      let moving = false;
      letters.forEach((letter) => {
        const distance = letter.target - letter.current;
        if (Math.abs(distance) > 0.0006) {
          letter.current += distance * WAVE_EASE;
          moving = true;
        } else {
          letter.current = letter.target;
        }
        letter.element.style.setProperty(
          "-webkit-text-stroke-width",
          `${(letter.current * MAX_STROKE).toFixed(4)}em`,
        );
      });
      frame = moving ? requestAnimationFrame(tick) : null;
    };

    const run = () => {
      if (frame === null && !reducedMotion.matches)
        frame = requestAnimationFrame(tick);
    };

    const resetForReducedMotion = () => {
      if (!reducedMotion.matches) return;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      letters.forEach((letter) => {
        letter.current = 0;
        letter.target = 0;
        letter.element.style.setProperty("-webkit-text-stroke-width", "0em");
      });
    };

    const handleMotionChange = () => resetForReducedMotion();
    startAnimationRef.current = run;
    measure();
    reducedMotion.addEventListener("change", handleMotionChange);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });

    return () => {
      disposed = true;
      if (frame !== null) cancelAnimationFrame(frame);
      reducedMotion.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", measure);
      lettersRef.current = [];
      startAnimationRef.current = () => {};
    };
  }, [waveEnabled, waveText]);

  const updateWave = (clientX?: number) => {
    const box = labelRef.current;
    const boxLeft =
      clientX === undefined || !box ? 0 : box.getBoundingClientRect().left;
    lettersRef.current.forEach((letter) => {
      if (clientX === undefined) {
        letter.target = 0;
        return;
      }
      const distance =
        Math.abs(clientX - boxLeft - letter.offset) / WAVE_RADIUS;
      letter.target = Math.exp(-distance * distance * 1.6);
    });
    startAnimationRef.current();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    updateWave(event.clientX);
  };
  const handlePointerLeave = () => updateWave();
  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") updateWave();
  };

  const label = waveEnabled ? (
    <span
      ref={labelRef}
      className="cta-label relative inline-flex touch-pan-y whitespace-nowrap select-none"
    >
      {Array.from(
        new ThaiSegmenter("th", { granularity: "grapheme" }).segment(waveText),
        (item, index) => (
          <span
            key={index}
            data-wave-letter=""
            className="inline-block whitespace-pre"
            style={{
              WebkitTextStrokeColor: "currentColor",
              WebkitTextStrokeWidth: "0em",
            }}
          >
            {item.segment}
          </span>
        ),
      )}
    </span>
  ) : (
    <span className={variant === "solid" ? "cta-label relative" : undefined}>
      {children}
    </span>
  );
  const content = (
    <>
      {icon && iconPosition === "start" ? (
        <span className="inline-flex shrink-0 overflow-hidden">{icon}</span>
      ) : null}
      {label}
      {icon && iconPosition === "end" ? (
        <span className="inline-flex shrink-0 overflow-hidden">{icon}</span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        title={title}
        aria-label={ariaLabel}
        onPointerMove={waveEnabled ? handlePointerMove : undefined}
        onPointerDown={waveEnabled ? handlePointerMove : undefined}
        onPointerLeave={waveEnabled ? handlePointerLeave : undefined}
        onPointerUp={waveEnabled ? handlePointerUp : undefined}
        onPointerCancel={waveEnabled ? handlePointerLeave : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <span
      className={classes}
      title={title}
      aria-label={ariaLabel}
      onPointerMove={waveEnabled ? handlePointerMove : undefined}
      onPointerDown={waveEnabled ? handlePointerMove : undefined}
      onPointerLeave={waveEnabled ? handlePointerLeave : undefined}
      onPointerUp={waveEnabled ? handlePointerUp : undefined}
      onPointerCancel={waveEnabled ? handlePointerLeave : undefined}
    >
      {content}
    </span>
  );
}
