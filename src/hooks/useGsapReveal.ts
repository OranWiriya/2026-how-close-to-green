import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveals for every `[data-section]` / `[data-reveal]`
 * pair, plus the staggered circle-packing reveal in the concept section.
 *
 * - Respects `prefers-reduced-motion: reduce` (no animation at all).
 * - All tweens are scoped with `gsap.context()` and reverted on unmount.
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>() {
  const scope = useRef<T>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;

    const ctx = gsap.context(() => {
      const heroTitleCharacters = root.querySelectorAll<HTMLElement>(
        "[data-hero-title-char]",
      );
      const heroTitleIcon = root.querySelector<SVGElement>(
        "[data-hero-title-icon]",
      );
      const heroSubtitle = root.querySelector<HTMLElement>(
        "[data-hero-subtitle]",
      );
      const heroCta = root.querySelector<HTMLElement>("[data-hero-cta]");

      if (heroTitleCharacters.length && heroTitleIcon && heroSubtitle && heroCta) {
        const heroIntro = gsap.timeline();
        heroIntro.fromTo(
          heroTitleCharacters,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            stagger: 0.055,
            ease: "power1.out",
          },
        );
        heroIntro.addLabel("title-icon", "-=0.1");
        heroIntro.addLabel("title-complete");
        heroIntro.fromTo(
          heroTitleIcon,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            ease: "power1.out",
          },
          "title-icon",
        );
        heroIntro.fromTo(
          heroSubtitle,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" },
          "title-complete",
        );
        heroIntro.fromTo(
          heroCta,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" },
        );
      }

      root
        .querySelectorAll<HTMLElement>("[data-section]")
        .forEach((section) => {
          const targets = section.querySelectorAll("[data-reveal]");
          if (!targets.length) return;

          gsap.fromTo(
            targets,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 84%",
                once: true,
              },
            },
          );
        });

      const circles = root.querySelectorAll<SVGElement>(
        "[data-concept-circles] .concept-circle",
      );

      if (circles.length) {
        // `data-section` is a valueless attribute, so trigger off the element
        // itself rather than a `[data-section="concept"]` selector.
        const conceptSection =
          circles[0].closest<HTMLElement>("[data-section]") ?? circles[0];

        gsap.fromTo(
          circles,
          { scale: 0, transformOrigin: "50% 50%" },
          {
            scale: 1,
            duration: 0.65,
            stagger: 0.045,
            ease: "back.out(1.3)",
            scrollTrigger: {
              trigger: conceptSection,
              start: "top 78%",
              once: true,
            },
          },
        );
      }

      // Fonts can change layout height; recalculate trigger positions once ready.
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return scope;
}
