"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenis smooth scroll wired into GSAP's single ticker so ScrollTrigger
 * stays perfectly in sync — no double RAF loops, no jitter.
 *
 * Reduced-motion: if the OS requests reduced motion, Lenis is skipped
 * entirely (native scroll remains). Children always render.
 *
 * Cleanup: removes ticker fn, destroys Lenis instance, and kills any
 * ScrollTrigger instances created during the effect's lifetime.
 */
export function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number): void => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
