import { useEffect, useRef, useState } from "react";
import "./PageLoader.css";
import { notifyPageLoaderDone } from "../../lib/pageLoaderGate";

const TREE_ICON_PATH =
  "M32 6C23.5 6 16.8 11.6 15.6 19.2C10.1 20.6 6 25.6 6 31.6C6 38.7 11.7 44.4 18.8 44.4H28V56C28 57.1 28.9 58 30 58H34C35.1 58 36 57.1 36 56V44.4H45.2C52.3 44.4 58 38.7 58 31.6C58 25.6 53.9 20.6 48.4 19.2C47.2 11.6 40.5 6 32 6Z";

/**
 * The tree path spans 6..58 inside this 64-unit viewBox. The padding keeps the
 * 3px outline (1.5px outside the path) from being clipped by the SVG viewport.
 */
const VIEW_BOX = "0 0 64 64";
/** The tree path covers 52 of the 64 viewBox units. */
const TREE_EXTENT_RATIO = 52 / 64;
/** Extra magnification past the viewport edge so the tree fully overshoots it. */
const OVERSCAN = 1.25;

/** Must match the CSS animation durations in PageLoader.css. */
const ARRIVE_MS = 600;
const EXPAND_MS = 520;
const REDUCED_VISIBLE_MS = 200;

type LoaderPhase = "idle" | "arriving" | "expanding";

/**
 * Full-screen white splash shown when the site first loads: a white tree icon
 * with a 3px brand-green outline zooms in at the centre (300ms ease-out) with
 * a springy settle, waits for the window + fonts, then accelerates until the
 * tree is larger than the screen. At that moment the overlay is removed and
 * the site's own animations are released (see `pageLoaderGate`).
 */
export function PageLoader() {
  const [mounted, setMounted] = useState(true);
  const [phase, setPhase] = useState<LoaderPhase>("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const icon = iconRef.current;
    if (!root || !icon) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mountedAt = performance.now();

    // Size the final expansion from the live viewport + icon box so the tree
    // always ends up bigger than the screen on any display.
    const iconSize = icon.clientWidth || 144;
    const treeExtent = iconSize * TREE_EXTENT_RATIO;
    const endScale =
      (Math.max(window.innerWidth, window.innerHeight) / treeExtent) * OVERSCAN;
    root.style.setProperty("--page-loader-end-scale", endScale.toFixed(2));

    let cancelled = false;
    let finished = false;
    let resourcesReady = false;
    let arriveFinished = false;
    let expanding = false;
    let raf = 0;
    let arriveFallbackTimer: number | undefined;
    let expandFallbackTimer: number | undefined;
    let reducedTimer: number | undefined;
    let loadListener: (() => void) | undefined;

    const finishEntrance = () => {
      if (cancelled || finished) return;
      finished = true;
      if (arriveFallbackTimer !== undefined)
        window.clearTimeout(arriveFallbackTimer);
      if (expandFallbackTimer !== undefined)
        window.clearTimeout(expandFallbackTimer);
      if (reducedTimer !== undefined) window.clearTimeout(reducedTimer);

      // Release the site's entrance + scroll animations, then remove the
      // overlay in the same tick. The site builds its timelines paused so the
      // first visible frame is the true start of its animations.
      notifyPageLoaderDone();
      setMounted(false);
    };

    const tryExpand = () => {
      if (cancelled || finished || expanding) return;
      if (!arriveFinished || !resourcesReady) return;
      expanding = true;
      setPhase("expanding");
      expandFallbackTimer = window.setTimeout(
        finishEntrance,
        EXPAND_MS + 800,
      );
    };

    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.target !== icon) return;
      if (event.animationName === "page-loader-arrive") {
        arriveFinished = true;
        if (arriveFallbackTimer !== undefined) {
          window.clearTimeout(arriveFallbackTimer);
          arriveFallbackTimer = undefined;
        }
        tryExpand();
      } else if (event.animationName === "page-loader-expand") {
        finishEntrance();
      }
    };

    icon.addEventListener("animationend", handleAnimationEnd);

    if (!reduced) {
      // Hold the icon's first frame until the browser is producing smooth
      // frames again, so the zoom-in plays in full instead of being swallowed
      // by the main-thread work of mounting the rest of the page.
      let lastFrame = mountedAt;
      const startWhenSmooth = () => {
        raf = requestAnimationFrame(() => {
          if (cancelled) return;
          const now = performance.now();
          const gap = now - lastFrame;
          lastFrame = now;
          if (gap < 40) {
            setPhase("arriving");
            arriveFallbackTimer = window.setTimeout(() => {
              if (cancelled || arriveFinished) return;
              arriveFinished = true;
              tryExpand();
            }, ARRIVE_MS + 800);
          } else {
            startWhenSmooth();
          }
        });
      };
      startWhenSmooth();
    }

    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadListener = () => resolve();
            window.addEventListener("load", loadListener, { once: true });
          });
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([loaded, fontsReady]).then(() => {
      if (cancelled) return;
      resourcesReady = true;
      if (reduced) {
        const remaining = Math.max(
          0,
          REDUCED_VISIBLE_MS - (performance.now() - mountedAt),
        );
        reducedTimer = window.setTimeout(finishEntrance, remaining);
      } else {
        tryExpand();
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (arriveFallbackTimer !== undefined)
        window.clearTimeout(arriveFallbackTimer);
      if (expandFallbackTimer !== undefined)
        window.clearTimeout(expandFallbackTimer);
      if (reducedTimer !== undefined) window.clearTimeout(reducedTimer);
      if (loadListener) window.removeEventListener("load", loadListener);
      icon.removeEventListener("animationend", handleAnimationEnd);
    };
  }, []);

  if (!mounted) return null;

  const phaseClass =
    phase === "arriving"
      ? "page-loader--arriving"
      : phase === "expanding"
        ? "page-loader--expanding"
        : "";

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="กำลังโหลดหน้าเว็บ"
      className={`page-loader fixed inset-0 z-[100] flex items-center justify-center bg-white ${phaseClass}`}
    >
      <svg
        ref={iconRef}
        viewBox={VIEW_BOX}
        fill="#FFFFFF"
        stroke="#2C923A"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="page-loader__icon h-32 w-32 md:h-36 md:w-36"
      >
        <path d={TREE_ICON_PATH} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
