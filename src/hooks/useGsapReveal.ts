import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onPageLoaderDone } from "../lib/pageLoaderGate";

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
    let cleanup: (() => void) | undefined;

    const init = () => {
      if (cancelled) return;

      // Hold GSAP at its starting state while the timelines and ScrollTriggers
      // are built, so setup time doesn't eat into the first visible frames.
      gsap.globalTimeline.pause();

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
            // The concrete panel and the policy intro own their content reveals on
            // desktop (see the ScrollTrigger timelines below), so skip their
            // generic reveals there.
            const targets = Array.from(
              section.querySelectorAll<HTMLElement>("[data-reveal]"),
            ).filter(
              (target) =>
                !(
                  hasDesktopIntro &&
                  (target.closest("[data-concrete-content]") ||
                    target.closest("[data-policy-intro]"))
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
        const statHighlights = Array.from(
          root.querySelectorAll<HTMLElement>("[data-concrete-item] .concrete-stat"),
        );
        const calloutHighlights = callout
          ? Array.from(callout.querySelectorAll<HTMLElement>(".concrete-stat"))
          : [];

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
        const SWEEP_DURATION = 0.55;
        const END_HOLD = 0.2;
        // Stat highlights wait for the pixel map to finish assembling
        // (bright cells end around 1.3 + 0.42 + 7×0.06 ≈ 2.14) and then sweep
        // their underline + colour from left to right.
        const STAT_AT = 2.18;
        const STAT_STAGGER = 0.08;
        const STAT_HOLD = 0.15;
        // After the sweep completes, each highlight smoothly thickens into its
        // bold weight and its underline bounces up to 3px. The callout's
        // underline instead thickens to 8px with a quick ease-out.
        const SETTLE_DURATION = 0.4;
        const CALLOUT_UNDERLINE_SCALE = 8 / 1.5;
        const CALLOUT_UNDERLINE_DURATION = 0.2;
        const statEndAt = statHighlights.length
          ? STAT_AT +
            SWEEP_DURATION +
            SETTLE_DURATION +
            STAT_STAGGER * (statHighlights.length - 1)
          : STAT_AT;
        const itemCount = items.length;
        // Build the paragraph schedule up front so the first paragraph (which
        // holds the two stats) can stay on screen until their sweep finishes.
        const itemTimings: { inAt: number; outAt: number | null }[] = [];
        let cursor = FIRST_ITEM_AT;
        items.forEach((_, index) => {
          const inAt = cursor;
          let outAt: number | null = null;
          if (index < itemCount - 1) {
            outAt = cursor + ITEM_IN + ITEM_HOLD;
            if (index === 0 && statHighlights.length) {
              outAt = Math.max(outAt, statEndAt + STAT_HOLD);
            }
            cursor = outAt + ITEM_OUT;
          }
          itemTimings.push({ inAt, outAt });
        });
        const lastItemInEnd =
          itemTimings.length > 0
            ? itemTimings[itemTimings.length - 1].inAt + ITEM_IN
            : FIRST_ITEM_AT + ITEM_IN;
        const calloutAt = lastItemInEnd + CALLOUT_DELAY;
        // Callout highlights sweep once the callout has risen into place.
        const CALLOUT_SWEEP_STAGGER = 0.12;
        const calloutSweepAt = calloutAt + CALLOUT_IN;
        const calloutSweepEnd = calloutHighlights.length
          ? calloutSweepAt +
            SWEEP_DURATION +
            SETTLE_DURATION +
            CALLOUT_SWEEP_STAGGER * (calloutHighlights.length - 1)
          : calloutAt + CALLOUT_IN;
        const totalDuration =
          Math.max(calloutAt + CALLOUT_IN, calloutSweepEnd) + END_HOLD;

        gsap.set(panel, { transformOrigin: "50% 50%" });
        gsap.set(items, { opacity: 0, y: 40 });
        if (heading) gsap.set(heading, { opacity: 0, y: 40 });
        if (callout) gsap.set(callout, { opacity: 0 });
        if (statHighlights.length) {
          gsap.set(statHighlights, {
            "--stat-progress": 0,
            "--stat-emphasis": 0,
            "--stat-underline": 1,
          });
        }
        if (calloutHighlights.length) {
          gsap.set(calloutHighlights, {
            "--stat-progress": 0,
            "--stat-emphasis": 0,
            "--stat-underline": 1,
          });
        }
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
        items.forEach((item, index) => {
          const timing = itemTimings[index];
          if (!timing) return;
          tl.fromTo(
            item,
            { y: 40 },
            {
              y: 0,
              duration: ITEM_IN,
              ease: "back.out(1.8)",
              immediateRender: false,
            },
            timing.inAt,
          ).fromTo(
            item,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.24,
              ease: "power2.out",
              immediateRender: false,
            },
            timing.inAt,
          );

          if (timing.outAt !== null) {
            tl.to(
              item,
              { opacity: 0, y: -24, duration: ITEM_OUT, ease: "power1.in" },
              timing.outAt,
            );
          }
        });

        // Stat highlights ("2.60%", "7.30 ตารางเมตรต่อคน"): one progress value
        // drives both the underline scaleX and the text colour wipe left → right
        // once the pixel map has finished assembling.
        if (statHighlights.length) {
          tl.fromTo(
            statHighlights,
            { "--stat-progress": 0 },
            {
              "--stat-progress": 1,
              duration: SWEEP_DURATION,
              ease: "power2.inOut",
              stagger: STAT_STAGGER,
            },
            STAT_AT,
          );
          tl.fromTo(
            statHighlights,
            { "--stat-emphasis": 0 },
            {
              "--stat-emphasis": 1,
              duration: SETTLE_DURATION,
              ease: "power2.out",
              stagger: STAT_STAGGER,
            },
            STAT_AT + SWEEP_DURATION,
          ).fromTo(
            statHighlights,
            { "--stat-underline": 1 },
            {
              "--stat-underline": 2,
              duration: SETTLE_DURATION,
              ease: "back.out(2.6)",
              stagger: STAT_STAGGER,
            },
            STAT_AT + SWEEP_DURATION,
          );
        }

        // Callout highlights: same underline + colour wipe, timed right after the
        // callout has faded/risen in, then the same settle (bold + underline pop).
        if (calloutHighlights.length) {
          tl.fromTo(
            calloutHighlights,
            { "--stat-progress": 0 },
            {
              "--stat-progress": 1,
              duration: SWEEP_DURATION,
              ease: "power2.inOut",
              stagger: CALLOUT_SWEEP_STAGGER,
            },
            calloutSweepAt,
          );
          tl.fromTo(
            calloutHighlights,
            { "--stat-emphasis": 0 },
            {
              "--stat-emphasis": 1,
              duration: SETTLE_DURATION,
              ease: "power2.out",
              stagger: CALLOUT_SWEEP_STAGGER,
            },
            calloutSweepAt + SWEEP_DURATION,
          ).fromTo(
            calloutHighlights,
            { "--stat-underline": 1 },
            {
              "--stat-underline": CALLOUT_UNDERLINE_SCALE,
              duration: CALLOUT_UNDERLINE_DURATION,
              ease: "power2.out",
              stagger: CALLOUT_SWEEP_STAGGER,
            },
            calloutSweepAt + SWEEP_DURATION,
          );
        }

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

      // Desktop-only: Policy Intro pins once it reaches the top of the viewport.
      // Heading, each paragraph and the media block fade in while floating up one
      // after another; once all are in, the whole composition glides up so the
      // heading rests 64px from the top edge of the screen.
      mm.add("(min-width: 1024px)", () => {
        const section = root.querySelector<HTMLElement>("[data-policy-intro]");
        const copy = root.querySelector<HTMLElement>("[data-policy-copy]");
        const parts = Array.from(
          root.querySelectorAll<HTMLElement>(
            "[data-policy-intro] [data-policy-part]",
          ),
        );
        if (!section || !copy || !parts.length) return;

        const media = section.querySelector<HTMLElement>("[data-policy-media]");
        const moveTargets = [copy, media].filter(
          (el): el is HTMLElement => el !== null,
        );

        const FIRST_AT = 0.08;
        const PART_STEP = 0.28;
        const PART_IN = 0.5;
        const SHIFT_PAUSE = 0.12;
        const SHIFT_DURATION = 0.5;
        // After the block has reached the 64px top margin, keep the section
        // pinned for a beat so the block visibly stays stuck to the top edge
        // while the user keeps scrolling, before the section releases.
        const TOP_HOLD = 0.9;
        const lastInEnd = FIRST_AT + PART_STEP * (parts.length - 1) + PART_IN;
        const shiftAt = lastInEnd + SHIFT_PAUSE;
        const totalDuration = shiftAt + SHIFT_DURATION + TOP_HOLD;

        const TOP_MARGIN = 64;
        const layoutTopWithin = (el: HTMLElement, ancestor: HTMLElement) => {
          let top = 0;
          let node: HTMLElement | null = el;
          while (node && node !== ancestor) {
            top += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
          }
          return top;
        };
        // The text block (heading + paragraphs) starts vertically centred in the
        // viewport, then rises with scroll until its top sits TOP_MARGIN below
        // the top edge. The media block moves with it, keeping the same gap.
        const centeredY = () =>
          (window.innerHeight - copy.offsetHeight) / 2 -
          layoutTopWithin(copy, section);
        const topY = () => TOP_MARGIN - layoutTopWithin(copy, section);

        gsap.set(parts, { opacity: 0, y: 32 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.round(totalDuration * 100)}%`,
            pin: section,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Function-based so a refresh/resize re-centres the block.
        tl.set(moveTargets, { y: () => centeredY() }, 0);

        parts.forEach((part, index) => {
          tl.to(
            part,
            {
              opacity: 1,
              y: 0,
              duration: PART_IN,
              ease: "power2.out",
            },
            FIRST_AT + index * PART_STEP,
          );
        });

        if (moveTargets.length) {
          tl.to(
            moveTargets,
            {
              y: () => topY(),
              duration: SHIFT_DURATION,
              ease: "power2.inOut",
            },
            shiftAt,
          );
        }

        tl.to({}, { duration: TOP_HOLD }, shiftAt + SHIFT_DURATION);
      });

      let resumeRaf = 0;
      const resume = () => {
        if (!cancelled) gsap.globalTimeline.resume();
      };

      cleanup = () => {
        cancelAnimationFrame(resumeRaf);
        gsap.globalTimeline.resume();
        mm.revert();
        ctx.revert();
      };

      // The loader removes its overlay in the same tick; resume on the next
      // frame so the animations start from their first frame on screen.
      resumeRaf = requestAnimationFrame(resume);
    };

    // Wait until the page loader's tree icon has finished expanding before
    // building any GSAP timelines, so the site's animations play afterwards.
    const stopWaiting = onPageLoaderDone(init);

    return () => {
      cancelled = true;
      stopWaiting();
      cleanup?.();
    };
  }, []);

  return scope;
}
