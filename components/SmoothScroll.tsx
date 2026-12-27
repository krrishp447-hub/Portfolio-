"use client";

import { useEffect, useSyncExternalStore } from "react";
import { registerScrollEngine } from "./scrollLock";

const MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Scroll damping, the heavy glide you get on Apple product pages.
 *
 * Lenis damps the real scroll position rather than transforming a wrapper, so
 * `position: sticky` and `position: fixed` keep working inside the page.
 *
 * Off entirely under reduced motion. Overriding someone's scroll physics when
 * they have asked the OS for less motion is exactly the case the setting exists
 * for, and native scrolling is the correct fallback.
 */
export function SmoothScroll() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOTION).matches,
    () => true,
  );

  useEffect(() => {
    if (reduced) return;

    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        // Roughly a second to settle: long enough to feel weighted, short
        // enough that the page still answers a flick.
        duration: 1.1,
        // Exponential ease out. Fast at the start, long tail, no bounce.
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        // Touch devices already have momentum scrolling; doubling it feels wrong.
        syncTouch: false,
        // Jumps from the chapter nav glide instead of teleporting.
        anchors: true,
        autoRaf: true,
      });

      // Overlays need to be able to stop the page behind them.
      registerScrollEngine(lenis);

      cleanup = () => {
        registerScrollEngine(null);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduced]);

  return null;
}
