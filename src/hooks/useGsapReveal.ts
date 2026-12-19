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

      const hasDesktopIntro = window.matchMedia("(min-width: 1024px)").matches;

      root
        .querySelectorAll<HTMLElement>("[data-section]")
        .forEach((section) => {
          // The concrete panel owns its own content fade on desktop (see the
          // ScrollTrigger timeline below), so skip its generic reveals there.
          const targets = Array.from(
            section.querySelectorAll<HTMLElement>("[data-reveal]"),
          ).filter(
            (target) =>
              !(
                hasDesktopIntro &&
                target.closest("[data-concrete-content]")
              ),
          );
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

    // Desktop-only: the concrete panel itself starts as a small green box in
    // the middle of the screen, then expands into its real layout box while
    // pinned for one viewport of scroll. Mobile/tablet keep the plain panel.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const stage = root.querySelector<HTMLElement>(
        "[data-concrete-intro-stage]",
      );
      const panel = root.querySelector<HTMLElement>("[data-concrete-panel]");
      const content = root.querySelector<HTMLElement>(
        "[data-concrete-content]",
      );
      if (!stage || !panel || !content) return;

      const BOX_SIZE = 100;

      // Layout offsets are unaffected by CSS transforms, so this stays valid
      // even while the panel is scaled down.
      const offsetWithin = (el: HTMLElement, ancestor: HTMLElement) => {
        let left = 0;
        let top = 0;
        let node: HTMLElement | null = el;
        while (node && node !== ancestor) {
          left += node.offsetLeft;
          top += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        return { left, top };
      };

      const getBox = () => {
        const width = panel.offsetWidth;
        const height = panel.offsetHeight;
        const { left, top } = offsetWithin(panel, stage);
        const panelCenterX = left + width / 2;
        const panelCenterY = top + height / 2;
        return {
          x: stage.offsetWidth / 2 - panelCenterX,
          yCentered: window.innerHeight / 2 - panelCenterY,
          yOffscreen:
            window.innerHeight + 50 + BOX_SIZE / 2 - panelCenterY,
          scaleX: BOX_SIZE / width,
          scaleY: BOX_SIZE / height,
        };
      };

      const heading = root.querySelector<HTMLElement>(
        "[data-concrete-heading]",
      );
      const items = Array.from(
        root.querySelectorAll<HTMLElement>("[data-concrete-item]"),
      );
      const callout = root.querySelector<HTMLElement>(
        "[data-concrete-callout]",
      );
      const pixel = root.querySelector<HTMLElement>("[data-concrete-pixel]");
      const mapBlue = Array.from(
        root.querySelectorAll<SVGRectElement>('[data-map-layer="blue"] rect'),
      );
      const mapDark = Array.from(
        root.querySelectorAll<SVGRectElement>('[data-map-layer="dark"] rect'),
      );
      const mapBright = Array.from(
        root.querySelectorAll<SVGRectElement>('[data-map-layer="bright"] rect'),
      );

      const HEADING_AT = 0.85;
      const HEADING_IN = 0.4;
      const ITEM_IN = 0.4;
      const ITEM_HOLD = 0.35;
      const ITEM_OUT = 0.15;
      const FIRST_ITEM_AT = 0.95;
      const TEXT_OUT_AT = 0.15;
      const TEXT_OUT = 0.4;
      const CALLOUT_DELAY = 1;
      const CALLOUT_IN = 0.5;
      const END_HOLD = 0.2;
      const itemCount = items.length;
      const lastItemInEnd =
        itemCount > 0
          ? FIRST_ITEM_AT +
            itemCount * ITEM_IN +
            (itemCount - 1) * (ITEM_HOLD + ITEM_OUT)
          : FIRST_ITEM_AT + ITEM_IN;
      const calloutAt = lastItemInEnd + CALLOUT_DELAY;
      const totalDuration = calloutAt + CALLOUT_IN + END_HOLD;

      gsap.set(panel, { transformOrigin: "50% 50%" });
      gsap.set(items, { opacity: 0, y: 40 });
      if (heading) gsap.set(heading, { opacity: 0, y: 40 });
      if (callout) gsap.set(callout, { opacity: 0 });
      const mapCells = [...mapBlue, ...mapDark, ...mapBright];
      if (mapCells.length) {
        gsap.set(mapCells, {
          transformOrigin: "50% 50%",
          opacity: 0,
          scale: 0.35,
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(totalDuration * 100)}%`,
          pin: stage,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1. Slide the small box up from below the viewport to the centre.
      tl.fromTo(
        panel,
        {
          x: () => getBox().x,
          y: () => getBox().yOffscreen,
          scaleX: () => getBox().scaleX,
          scaleY: () => getBox().scaleY,
        },
        {
          x: () => getBox().x,
          y: () => getBox().yCentered,
          duration: 0.3,
        },
        0,
      )
        // 2. Expand the same panel into its full layout box.
        .fromTo(
          panel,
          {
            x: () => getBox().x,
            y: () => getBox().yCentered,
            scaleX: () => getBox().scaleX,
            scaleY: () => getBox().scaleY,
          },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.35,
            immediateRender: false,
          },
          0.3,
        )
        // 3. Reveal the rest of the panel once it has fully expanded.
        .fromTo(
          content,
          { opacity: 0 },
          { opacity: 1, duration: 0.12 },
          0.78,
        );

      if (heading) {
        // Heading bounces in once and stays visible.
        tl.fromTo(
          heading,
          { y: 40 },
          {
            y: 0,
            duration: HEADING_IN,
            ease: "back.out(1.8)",
            immediateRender: false,
          },
          HEADING_AT,
        ).fromTo(
          heading,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.24,
            ease: "power2.out",
            immediateRender: false,
          },
          HEADING_AT,
        );
      }

      // Paragraphs: one at a time, bounce-fade in, then the previous
      // paragraph fades out as the next one comes in. The heading stays put.
      let cursor = FIRST_ITEM_AT;
      items.forEach((item, index) => {
        tl.fromTo(
          item,
          { y: 40 },
          {
            y: 0,
            duration: ITEM_IN,
            ease: "back.out(1.8)",
            immediateRender: false,
          },
          cursor,
        ).fromTo(
          item,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.24,
            ease: "power2.out",
            immediateRender: false,
          },
          cursor,
        );

        if (index < itemCount - 1) {
          const outAt = cursor + ITEM_IN + ITEM_HOLD;
          tl.to(
            item,
            { opacity: 0, y: -24, duration: ITEM_OUT, ease: "power1.in" },
            outAt,
          );
          cursor = outAt + ITEM_OUT;
        }
      });

      // Pixel map assembles in a random order after the panel opens: river
      // cells turn on first, the park grid ripples in next, and the bright
      // green highlights pop in last.
      if (mapBlue.length) {
        tl.to(
          mapBlue,
          {
            opacity: 1,
            scale: 1,
            duration: 0.32,
            ease: "back.out(1.6)",
            stagger: { each: 0.014, from: "random" },
          },
          0.88,
        );
      }
      if (mapDark.length) {
        tl.to(
          mapDark,
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: "back.out(1.4)",
            stagger: { each: 0.0012, from: "random" },
          },
          0.96,
        );
      }
      if (mapBright.length) {
        tl.to(
          mapBright,
          {
            opacity: 1,
            scale: 1,
            duration: 0.42,
            ease: "back.out(2.4)",
            stagger: { each: 0.06, from: "random" },
          },
          1.3,
        );
      }

      // Text + pixel artwork leave upward before the callout arrives.
      const textTargets = [
        heading,
        ...items,
        pixel,
      ].filter((el): el is HTMLElement => el !== null);
      if (textTargets.length) {
        tl.to(
          textTargets,
          {
            opacity: 0,
            y: -80,
            duration: TEXT_OUT,
            stagger: 0.06,
            ease: "power2.in",
          },
          lastItemInEnd + TEXT_OUT_AT,
        );
      }

      // Callout: only after every paragraph is shown and the user scrolls one
      // more viewport — fades in while rising from below to the screen centre.
      if (callout) {
        tl.fromTo(
          callout,
          {
            opacity: 0,
            y: () => Math.round(window.innerHeight * 0.35),
          },
          {
            opacity: 1,
            y: 0,
            duration: CALLOUT_IN,
            ease: "power2.out",
            immediateRender: false,
          },
          calloutAt,
        );
      }

      // Trailing hold: keep the callout on screen for a beat before unpin.
      tl.to({}, { duration: END_HOLD }, totalDuration - END_HOLD);
    });

    return () => {
      cancelled = true;
      mm.revert();
      ctx.revert();
    };
  }, []);

  return scope;
}
